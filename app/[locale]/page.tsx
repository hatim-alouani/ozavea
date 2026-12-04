import { locales, type Locale } from '@/lib/i18n';
import { supabasePublic } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Storefront from '@/components/store/storefront';
export default async function StorePage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params; if(!locales.includes(locale as Locale)) notFound();
 let products:any[]=[]; let productsError=false;
 try {
  const {data,error}=await supabasePublic().from('products').select('*').eq('active',true).order('created_at',{ascending:false}).limit(12);
  if(error) throw error;
  products=data??[];
 } catch(error) {
  console.error('Failed to load storefront products from Supabase.',error);
  productsError=true;
 }
 return <Storefront locale={locale as Locale} databaseProducts={products} productsError={productsError}/>;
}
