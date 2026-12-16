import { AcrClient } from './acr-client';
import Script from 'next/script';
import './globals.css';
import './refresh.css';
import type { Metadata } from 'next';
import "./site-chrome-fixes.css";

export const metadata: Metadata = { metadataBase: new URL('https://outsourcepayrollcompany.com'), title: { default: 'Outsource Payroll Company | Filipino Payroll Support', template: '%s | Outsource Payroll Company' }, description: 'Plan Filipino payroll support for timesheets, employee changes, inbox questions, provider handoffs, and pre-payroll checks.', openGraph: { title: 'Outsource Payroll Company', description: 'Practical payroll support from Filipino talent, with clear tasks, access limits, and owner checks.', url: 'https://outsourcepayrollcompany.com', siteName: 'Outsource Payroll Company', type:'website' } };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body>{children}<AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'outsource-payroll-company',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
        <Script
          id="databull-analytics"
          src="https://databull.stealthagents.us/js/script.js"
          data-website-id="dc_3v4l78agijzmwu"
          data-domain="outsourcepayrollcompany.com"
          strategy="afterInteractive"
        /><PostCoverAssets /></body></html>}

import PostCoverAssets from "./PostCoverAssets";
