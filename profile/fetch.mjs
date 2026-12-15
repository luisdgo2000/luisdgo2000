import fs from 'node:fs/promises';
const cfg=JSON.parse(await fs.readFile(new URL('./config.json',import.meta.url),'utf8'));
const token=process.env.GITHUB_TOKEN;
if(!token){console.log('No GITHUB_TOKEN; keeping existing snapshot or sample data.');process.exit(0)}
async function query(q,variables){
 const r=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json','User-Agent':'pixel-profile'},body:JSON.stringify({query:q,variables})});
 const j=await r.json();if(!r.ok||j.errors?.length)throw new Error(`GitHub API: ${JSON.stringify(j.errors??r.status)}`);return j.data;
}
const basic=`query($login:String!){user(login:$login){followers{totalCount} repositories(privacy:PUBLIC,ownerAffiliations:OWNER){totalCount} contributionsCollection{totalCommitContributions totalPullRequestContributions totalIssueContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
const {user}=await query(basic,{login:cfg.username});if(!user)throw Error('User not found');
let cursor=null,stars=0,langs={},repositories=0;
do {const {user:u}=await query(`query($login:String!,$cursor:String){user(login:$login){repositories(first:50,after:$cursor,privacy:PUBLIC,ownerAffiliations:OWNER,isFork:false){pageInfo{hasNextPage endCursor} nodes{stargazerCount languages(first:100){edges{size node{name color}}}}}}}`,{login:cfg.username,cursor});const page=u.repositories;for(const r of page.nodes){repositories++;stars+=r.stargazerCount;for(const e of r.languages.edges){langs[e.node.name]??={bytes:0,color:e.node.color};langs[e.node.name].bytes+=e.size}}cursor=page.pageInfo.hasNextPage?page.pageInfo.endCursor:null;}while(cursor);
const c=user.contributionsCollection;
const out={source:'github',period:'trailing year',stats:{commits:c.totalCommitContributions,prs:c.totalPullRequestContributions,issues:c.totalIssueContributions,stars,repos:repositories},followers:user.followers.totalCount,days:c.contributionCalendar.weeks.flatMap(w=>w.contributionDays),total:c.contributionCalendar.totalContributions,languages:Object.entries(langs).map(([name,v])=>({name,...v})).sort((a,b)=>b.bytes-a.bytes)};
await fs.mkdir(new URL('./data/',import.meta.url),{recursive:true});await fs.writeFile(new URL('./data/github.json',import.meta.url),JSON.stringify(out,null,2));console.log('GitHub snapshot saved (public owned non-fork repositories; contribution totals as returned by API).');
