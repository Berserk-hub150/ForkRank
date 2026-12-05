export function parseRepo(input){
  const text=input.trim(); let value=text;
  if(!text.includes('://')) value=text.startsWith('github.com/')?'https://'+text:'https://github.com/'+text;
  const u=new URL(value); if(u.origin!=='https://github.com'||u.username||u.password)throw Error('Use a public GitHub repository URL.');
  const p=u.pathname.split('/').filter(Boolean);if(p.length!==2||!/^[-A-Za-z0-9]+$/.test(p[0])||!/^[A-Za-z0-9_.-]+$/.test(p[1])||['.','..'].includes(p[1]))throw Error('Enter owner/repository or its GitHub URL.');
  const repo=p[1].replace(/\.git$/,'');if(!repo||repo==='.'||repo==='..')throw Error('Invalid repository name.');return {owner:p[0],repo};
}
export function rank(items){return [...new Map(items.filter(x=>x&&x.fork===true&&typeof x.full_name==='string'&&Number.isFinite(x.stargazers_count)).map(x=>[x.id??x.full_name,x])).values()].sort((a,b)=>b.stargazers_count-a.stargazers_count||a.full_name.localeCompare(b.full_name));}
export function filter(items,query='',language=''){const q=query.trim().toLowerCase();return items.filter(x=>(!language||x.language===language)&&(!q||[x.full_name,x.description,x.language].some(v=>String(v||'').toLowerCase().includes(q))));}
export function searchPath(page=1,language=''){const q='fork:only stars:>=1'+(language?' language:"'+language.replace(/["\\]/g,'')+'"':'');return '/search/repositories?'+new URLSearchParams({q,sort:'stars',order:'desc',per_page:'100',page:String(page)});}
export function forksPath(owner,repo,page=1){return `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/forks?sort=stargazers&per_page=100&page=${page}`;}
export async function request(path,signal){const r=await fetch('https://api.github.com'+path,{signal,headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}});if(!r.ok){const reset=r.headers.get('x-ratelimit-reset');throw Error(r.status===403||r.status===429?'GitHub API limit reached. '+(reset?'Retry after '+new Date(Number(reset)*1000).toLocaleTimeString()+'.':'Try again later.'):r.status===404?'Public repository not found.':`GitHub API error ${r.status}.`);}return {data:await r.json(),next:/rel="next"/.test(r.headers.get('link')||'')};}
