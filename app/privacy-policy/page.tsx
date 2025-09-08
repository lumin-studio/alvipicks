import { Viewport, Metadata } from 'next';

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
};

export const metadata: Metadata = {
    metadataBase: new URL('https://alvipicks.com/privacy-policy'),
    title: 'Privacy Policy | Alvipicks',
    description:
        'Alvipicks is dedicated to protecting the confidentiality and privacy of information it is entrusted with, and we take the utmost care to ensure that the personal information we obtain from you is not used in a way that you are unaware of or are not agreeable to.',
    keywords: [
        'logistics',
        'transport',
        'transportation',
        'item transportation',
        'vehicle transportation',
        'logistics services',
        'logistics company',
        'logistics provider',
        'logistics solutions',
        'logistics management',
        'logistics company in dublin',
        'logistics company in ireland',
    ],
    robots: 'index, follow',
    openGraph: {
        title: 'Privacy Policy | Alvipicks',
        siteName: 'Alvipicks',
        description:
            'Alvipicks is dedicated to protecting the confidentiality and privacy of information it is entrusted with, and we take the utmost care to ensure that the personal information we obtain from you is not used in a way that you are unaware of or are not agreeable to.',
        images: '/android-chrome-192x192.png',
        url: 'https://alvipicks.com/privacy-policy',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Privacy Policy | Alvipicks',
        description:
            'Alvipicks is dedicated to protecting the confidentiality and privacy of information it is entrusted with, and we take the utmost care to ensure that the personal information we obtain from you is not used in a way that you are unaware of or are not agreeable to.',
        images: '/android-chrome-192x192.png',
    },
    icons: {
        icon: '/favicon.ico',
    },
    alternates: {
        canonical: 'https://alvipicks.com/privacy-policy',
    },
    appleWebApp: {
        title: 'Privacy Policy | Alvipicks',
    },
};

export default function PrivacyPolicy() {
    return (
        <div className='mt-6 md:mt-12 max-w-4xl mx-auto'>
            <div className='prose prose-lg max-w-none'>
                <header className='mb-8 border-b border-gray-200 pb-6'>
                    <h1 className='text-4xl font-bold mb-2'>Privacy Policy</h1>
                    <div className='text-md'>
                        <p>
                            <strong>Effective Date:</strong> 6th September 2025
                        </p>
                        <p>
                            <strong>Last Updated:</strong> 6th September 2025
                        </p>
                    </div>
                </header>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>1. Introduction</h2>
                    <p className='mb-4'>
                        Alvipicks ("we," "us," or "our") is a logistics company based in Dublin, Ireland. We are
                        committed to protecting your privacy and complying with the General Data Protection Regulation
                        (GDPR) and all applicable Irish and European Union data protection laws.
                    </p>
                    <p className='mb-4'>
                        This Privacy Policy explains how we collect, use, and protect your personal information when you
                        visit our website or use our services.
                    </p>
                    <div className='bg-blue-50 p-4 rounded-lg border border-blue-200'>
                        <p className='text-gray-800 font-semibold'>Data Controller: Alvipicks</p>
                        <p className='text-gray-700'>
                            Email: <a href='mailto:info@alvipicks.com'>info@alvipicks.com</a>
                        </p>
                        <p className='text-gray-700'>
                            Phone: <a href='tel:019125944'>01 912 5944</a>
                        </p>
                    </div>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>2. Information We Collect</h2>

                    <div className='mb-6'>
                        <h3 className='text-xl font-semibold mb-3'>2.1 Contact Form Submission</h3>
                        <p className='mb-4'>
                            When you submit the contact form on our website, the following information may be collected:
                        </p>
                        <ul className='list-disc pl-6 mb-4'>
                            <li>
                                <strong>Contact Information:</strong> Name, email address, phone number
                            </li>
                            <li>
                                <strong>Additional Information:</strong> Any details you voluntarily provide in contact
                                form
                            </li>
                        </ul>
                    </div>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold  mb-4'>3. Legal Basis for Processing</h2>
                    <p className=' mb-4'>
                        Under GDPR Article 6, we process your personal data based on the following legal grounds:
                    </p>
                    <ul className='list-disc pl-6'>
                        <li>
                            <strong>Consent (Article 6(1)(a)):</strong> When you book an appointment, you provide
                            explicit consent for us to process your contact information
                        </li>
                        <li>
                            <strong>Legitimate Interests (Article 6(1)(f)):</strong> To respond to your business
                            inquiries and provide our web design services
                        </li>
                        <li>
                            <strong>Contract Performance (Article 6(1)(b)):</strong> To fulfill our contractual
                            obligations when providing services
                        </li>
                    </ul>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>4. How We Use Your Information</h2>
                    <p className=' mb-4'>We use the information collected solely for the following purposes:</p>
                    <ul className='list-disc pl-6 mb-4'>
                        <li>
                            <strong>Service Delivery:</strong> To help fulfil service delivery
                        </li>
                        <li>
                            <strong>Communication:</strong> To respond to your inquiries and provide information about
                            our logistics services
                        </li>
                        <li>
                            <strong>Business Operations:</strong> To maintain records of client communications and
                            potential logistics services
                        </li>
                    </ul>
                    <p className=''>
                        We do not use your data for marketing purposes, automated decision-making, or profiling.
                    </p>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>5. Data Sharing and Third Parties</h2>

                    <div className='mb-6'>
                        <h3 className='text-xl font-semibold mb-3'>5.1 Contact Form Submission</h3>
                        <p className='mb-4'>
                            When you submit the contact form on our website, your information is processed by Twilio
                            through their mail service. Twilio acts as a data processor in this capacity. Twilio has
                            implemented appropriate technical and organizational measures to ensure GDPR compliance.
                            appropriate technical and organizational measures to ensure GDPR compliance.
                        </p>
                    </div>

                    <div className='mb-6'>
                        <h3 className='text-xl font-semibold mb-3'>5.2 No Other Sharing</h3>
                        <p>
                            We do not sell, rent, or share your personal information with any other third parties except
                            as required by law or with your explicit consent.
                        </p>
                    </div>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>6. Data Security</h2>
                    <p className='mb-4'>
                        We implement appropriate technical and organizational security measures to protect your personal
                        data against unauthorized access, alteration, disclosure, or destruction. These measures
                        include:
                    </p>
                    <ul className='list-disc pl-6'>
                        <li>Secure data transmission protocols</li>
                        <li>Access controls and authentication procedures</li>
                        <li>Regular security assessments</li>
                    </ul>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>7. Data Retention</h2>
                    <p className='mb-4'>
                        We retain your personal data only as long as necessary for the purposes outlined in this policy:
                    </p>
                    <ul className='list-disc pl-6 mb-4'>
                        <li>
                            <strong>Appointment Data:</strong> Retained for 2 years after the last contact to maintain
                            business records
                        </li>
                        <li>
                            <strong>Inquiry Data:</strong> Retained for 1 year after initial contact unless a business
                            relationship is established
                        </li>
                    </ul>
                    <p>After the retention period expires, we will securely delete or anonymize your personal data.</p>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>8. Your Rights Under GDPR</h2>
                    <p className='mb-4'>
                        As a data subject, you have the following rights regarding your personal data:
                    </p>

                    <div className='grid md:grid-cols-2 gap-4 mb-6'>
                        <div className='bg-gray-50 p-4 rounded-lg'>
                            <h4 className='font-semibold text-gray-800 mb-2'>Right of Access (Article 15)</h4>
                            <p className='text-gray-700 text-sm'>
                                You can request a copy of the personal data we hold about you.
                            </p>
                        </div>
                        <div className='bg-gray-50 p-4 rounded-lg'>
                            <h4 className='font-semibold text-gray-800 mb-2'>Right to Rectification (Article 16)</h4>
                            <p className='text-gray-700 text-sm'>
                                You can request correction of inaccurate or incomplete personal data.
                            </p>
                        </div>
                        <div className='bg-gray-50 p-4 rounded-lg'>
                            <h4 className='font-semibold text-gray-800 mb-2'>Right to Erasure (Article 17)</h4>
                            <p className='text-gray-700 text-sm'>
                                You can request deletion of your personal data under certain circumstances.
                            </p>
                        </div>
                        <div className='bg-gray-50 p-4 rounded-lg'>
                            <h4 className='font-semibold text-gray-800 mb-2'>
                                Right to Restrict Processing (Article 18)
                            </h4>
                            <p className='text-gray-700 text-sm'>
                                You can request that we limit how we process your personal data.
                            </p>
                        </div>
                        <div className='bg-gray-50 p-4 rounded-lg'>
                            <h4 className='font-semibold text-gray-800 mb-2'>Right to Data Portability (Article 20)</h4>
                            <p className='text-gray-700 text-sm'>
                                You can request a copy of your data in a structured, machine-readable format.
                            </p>
                        </div>
                        <div className='bg-gray-50 p-4 rounded-lg'>
                            <h4 className='font-semibold text-gray-800 mb-2'>Right to Object (Article 21)</h4>
                            <p className='text-gray-700 text-sm'>
                                You can object to processing based on legitimate interests.
                            </p>
                        </div>
                    </div>

                    <div className='bg-green-50 p-4 rounded-lg border border-green-200 mb-4'>
                        <h4 className='font-semibold text-gray-800 mb-2'>Right to Withdraw Consent</h4>
                        <p className='text-gray-700'>
                            You can withdraw your consent at any time where processing is based on consent.
                        </p>
                    </div>

                    <p>To exercise any of these rights, please contact us using the details provided in Section 12.</p>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>9. Data Transfers</h2>
                    <p>
                        As we use Twilio's mail service, your data may be transferred to and processed in countries
                        outside the European Economic Area (EEA). Twilio has implemented appropriate safeguards,
                        including Standard Contractual Clauses, to ensure adequate protection of your data during
                        international transfers.
                    </p>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>10. Cookies and Tracking</h2>
                    <p>Our website does not use cookies or tracking technologies.</p>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>11. Children's Privacy</h2>
                    <p>
                        Our services are not directed to individuals under the age of 16. We do not knowingly collect
                        personal information from children under 16. If you become aware that a child has provided us
                        with personal information, please contact us immediately.
                    </p>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>12. Contact Information</h2>

                    <div className='grid md:grid-cols-2 gap-6'>
                        <div className='bg-blue-50 p-6 rounded-lg border border-blue-200'>
                            <h3 className='text-lg font-semibold text-gray-800 mb-3'>Data Protection Inquiries</h3>
                            <p className='text-gray-700 mb-4'>
                                For any questions about this Privacy Policy or to exercise your rights under GDPR:
                            </p>
                            <div className='space-y-2 text-gray-700'>
                                <p>
                                    <strong>Email:</strong> <a href='mailto:info@alvipicks.com'>info@alvipicks.com</a>
                                </p>
                                <p>
                                    <strong>Phone:</strong> <a href='tel:019125944'>01 912 5944</a>
                                </p>
                            </div>
                        </div>

                        <div className='bg-gray-50 p-6 rounded-lg border border-gray-200'>
                            <h3 className='text-lg font-semibold text-gray-800 mb-3'>Data Protection Authority</h3>
                            <p className='text-gray-700 mb-4'>
                                If you have concerns about how we handle your personal data, you have the right to lodge
                                a complaint with the Irish Data Protection Commission:
                            </p>
                            <div className='space-y-2 text-gray-700'>
                                <p>
                                    <strong>Website:</strong>{' '}
                                    <a href='https://www.dataprotection.ie' target='_blank' rel='noopener noreferrer'>
                                        www.dataprotection.ie
                                    </a>
                                </p>
                                <p>
                                    <strong>Phone:</strong> <a href='tel:+35317650100'>(01) 765 01 00</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>13. Changes to This Policy</h2>
                    <p className='mb-4'>
                        We may update this Privacy Policy from time to time to reflect changes in our practices or legal
                        requirements. We will notify you of any material changes by:
                    </p>
                    <ul className='list-disc pl-6'>
                        <li>Posting the updated policy on our website</li>
                        <li>Indicating the "Last Updated" date at the top of this policy</li>
                    </ul>
                </section>

                <section className='mb-8'>
                    <h2 className='text-2xl font-bold mb-4'>14. Governing Law</h2>
                    <p>
                        This Privacy Policy is governed by Irish law and the General Data Protection Regulation (EU
                        2016/679). Any disputes arising from this policy will be subject to the exclusive jurisdiction
                        of Irish courts.
                    </p>
                </section>
            </div>
        </div>
    );
}
