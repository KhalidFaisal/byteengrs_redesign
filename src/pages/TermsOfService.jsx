import { motion } from 'framer-motion';
import React from 'react';


const TermsOfService = () => {
    return (
        <div className="pt-20 min-h-screen bg-primary">
            <div className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Terms of Service</h1>
                    <p className="text-gray-400 mb-8">Last updated: November 22, 2024</p>

                    <div className="space-y-8 text-gray-300">
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                            <p>
                                By accessing and using the Byte Engineers website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">2. Services</h2>
                            <p className="mb-4">
                                Byte Engineers provides the following services:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Web Development</li>
                                <li>UI/UX Design</li>
                                <li>3D Interior Design</li>
                                <li>Video Editing</li>
                                <li>Digital Marketing</li>
                                <li>Lead Generation</li>
                                <li>Branding</li>
                                <li>Mobile App Development</li>
                            </ul>
                            <p className="mt-4">
                                We reserve the right to modify, suspend, or discontinue any service at any time without notice.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">3. User Responsibilities</h2>
                            <p className="mb-4">You agree to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Provide accurate and complete information</li>
                                <li>Maintain the confidentiality of your account credentials</li>
                                <li>Use our services only for lawful purposes</li>
                                <li>Not interfere with or disrupt our services</li>
                                <li>Not attempt to gain unauthorized access to our systems</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">4. Intellectual Property</h2>
                            <p className="mb-4">
                                All content on this website, including text, graphics, logos, images, and software, is the property of Byte Engineers or its content suppliers and is protected by international copyright laws.
                            </p>
                            <p>
                                You may not reproduce, distribute, modify, or create derivative works from any content without our express written permission.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">5. Project Terms</h2>
                            <p className="mb-4">
                                For all projects undertaken by Byte Engineers:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>A detailed project proposal and quote will be provided before work begins</li>
                                <li>Payment terms will be specified in the project agreement</li>
                                <li>Timelines are estimates and may be subject to change</li>
                                <li>Client approval is required at key milestones</li>
                                <li>Revisions beyond the agreed scope may incur additional charges</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">6. Payment Terms</h2>
                            <p className="mb-4">
                                Unless otherwise agreed:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>A deposit may be required before work commences</li>
                                <li>Invoices are due within 30 days of issuance</li>
                                <li>Late payments may incur interest charges</li>
                                <li>Work may be suspended for non-payment</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">7. Confidentiality</h2>
                            <p>
                                We respect the confidentiality of your business information and will not disclose it to third parties without your consent, except as required by law or as necessary to provide our services.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">8. Limitation of Liability</h2>
                            <p className="mb-4">
                                To the maximum extent permitted by law, Byte Engineers shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Your use or inability to use our services</li>
                                <li>Any unauthorized access to or use of our servers</li>
                                <li>Any interruption or cessation of services</li>
                                <li>Any bugs, viruses, or similar harmful components</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">9. Indemnification</h2>
                            <p>
                                You agree to indemnify and hold Byte Engineers harmless from any claims, damages, losses, liabilities, and expenses arising from your use of our services or violation of these terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">10. Termination</h2>
                            <p>
                                We reserve the right to terminate or suspend your access to our services at any time, without prior notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">11. Governing Law</h2>
                            <p>
                                These Terms of Service shall be governed by and construed in accordance with the laws of the United Arab Emirates, without regard to its conflict of law provisions.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">12. Changes to Terms</h2>
                            <p>
                                We reserve the right to modify these terms at any time. We will notify users of any material changes by posting the new terms on this page and updating the "Last updated" date.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">13. Contact Information</h2>
                            <p className="mb-4">
                                For questions about these Terms of Service, please contact us:
                            </p>
                            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                                <p className="mb-2"><strong className="text-white">Email:</strong> info@byteengrs.com</p>
                                <p className="mb-2"><strong className="text-white">Phone:</strong> +971 52 123 4567 (UAE)</p>
                                <p><strong className="text-white">Address:</strong> 1 41st St - Al Fahidi, Dubai, United Arab Emirates</p>
                            </div>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default TermsOfService;
