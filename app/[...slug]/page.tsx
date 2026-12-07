import { notFound } from 'next/navigation';
import { allPages } from '@/config/brand';
import PageRouter from '@/components/page-router';
export const dynamicParams=false;
export function generateStaticParams(){return allPages.filter(p=>p.href!=='/').map(p=>({slug:p.href.slice(1).split('/')}));}
export async function generateMetadata({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;const page=allPages.find(p=>p.href===`/${slug.join('/')}`);return {title:page?.title||'Page not found'};}
export default async function Page({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;const path=`/${slug.join('/')}`;if(!allPages.some(p=>p.href===path))notFound();return <PageRouter path={path}/>;}
