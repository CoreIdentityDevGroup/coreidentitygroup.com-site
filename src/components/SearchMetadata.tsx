import {Helmet} from 'react-helmet-async';
import {useRouterState} from '@tanstack/react-router';
import catalog from '../data/searchMetadata.json';
import {blogPosts} from '../data/blogPosts';
const origin='https://coreidentitygroup.com';
const aliases:Record<string,string>={'/ciag':'/advisory','/coreidentity-ai-advisory-group':'/advisory','/coreidentity-advisory-group':'/advisory','/governance-infrastructure':'/portfolio'};
export default function SearchMetadata(){
 const path=useRouterState({select:s=>s.location.pathname}).replace(/\/+$/,'')||'/';
 const canonical=origin+(aliases[path]||path);
 const entry=(catalog as Record<string,{title:string;description:string}>)[aliases[path]||path];
 const fallback:Record<string,[string,string]>={
 '/privacy':['Privacy Policy | CoreIdentity','How CoreIdentity collects, uses, and protects information when we interact through its website and services.'],
 '/terms':['Terms of Use | CoreIdentity','Terms governing use of the CoreIdentity corporate website and its information.'],
 '/founders':["Founder’s Brief | CoreIdentity",'Internal CoreIdentity founder briefing.'],
 };
 const defaults=fallback[path];
 const title=entry?.title||defaults?.[0]||'CoreIdentity: Governed AI Operations';
 const description=entry?.description||defaults?.[1]||'CoreIdentity builds AI workforces that operate within the authority you grant, combining executive advisory and Trust Infrastructure for Autonomous Execution.';
 const graph=[{'@type':'Organization','@id':origin+'/#organization',name:'CoreIdentity',legalName:'CoreIdentity Development Group Inc.',url:origin,logo:origin+'/images/brand/split-orbit-512.jpg'}, {'@type':'WebSite','@id':origin+'/#website',name:'CoreIdentity',url:origin,publisher:{'@id':origin+'/#organization'}},{'@type':'WebPage','@id':canonical+'#page',url:canonical,name:title,description,isPartOf:{'@id':origin+'/#website'}}];
 const post=blogPosts.find(p=>path==='/blog/'+p.slug);
 const article=post?{'@context':'https://schema.org','@type':'BlogPosting',headline:post.title,datePublished:post.date,description:post.excerpt,author:{'@type':'Person',name:post.author.split(',')[0]},publisher:{'@id':origin+'/#organization'},mainEntityOfPage:canonical}:null;
 return <Helmet>
 {defaults&&<title>{defaults[0]}</title>}{defaults&&<meta name="description" content={defaults[1]}/>}
 <link rel="canonical" href={canonical}/>
 <meta name="robots" content={(path==='/founders'||path==='/governance-console')?'noindex, nofollow':'index, follow, max-image-preview:large'}/>
 <meta property="og:site_name" content="CoreIdentity"/><meta property="og:locale" content="en_US"/>
 <meta property="og:type" content={path.startsWith('/blog/')?'article':'website'}/>
 <meta property="og:url" content={canonical}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/>
 <meta property="og:image" content={origin+'/images/brand/split-orbit-512.jpg'}/><meta property="og:image:width" content="512"/><meta property="og:image:height" content="512"/><meta property="og:image:alt" content="CoreIdentity Split Orbit emblem"/>
 <meta name="twitter:card" content="summary"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content={origin+'/images/brand/split-orbit-512.jpg'}/><meta name="twitter:image:alt" content="CoreIdentity Split Orbit emblem"/>
 <script type="application/ld+json">{JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script>
 {article&&<script type="application/ld+json">{JSON.stringify(article).replace(/</g,'\\u003c')}</script>}
 </Helmet>;
}
