import { motion } from 'framer-motion';
import React from 'react';


const PrivacyPolicy = () => {
    return (
        <div className="pt-20 min-h-screen bg-primary">
            <div className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Privacy Policy</h1>
                    <p className="text-gray-400 mb-8">Last updated: November 22, 2024</p>

                    <div className="space-y-8 text-gray-300">
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
                            <p className="mb-4">
                                At Byte Engineers, we collect information that you provide directly to us when you:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Fill out our contact form</li>
                                <li>Request a quote or consultation</li>
                                <li>Subscribe to our newsletter</li>
                                <li>Communicate with us via email or phone</li>
                            </ul>
                            <p className="mt-4">
                                This information may include your name, email address, phone number, company name, and any other details you choose to provide.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
                            <p className="mb-4">We use the information we collect to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Respond to your inquiries and provide customer support</li>
                                <li>Send you information about our services and updates</li>
                                <li>Improve our website and services</li>
                                <li>Comply with legal obligations</li>
                                <li>Prevent fraud and enhance security</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">3. Information Sharing and Disclosure</h2>
                            <p className="mb-4">
                                We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>With your consent</li>
                                <li>To comply with legal obligations</li>
                                <li>To protect our rights and property</li>
                                <li>With service providers who assist us in operating our website</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">4. Data Security</h2>
                            <p>
                                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">5. Cookies and Tracking Technologies</h2>
                            <p className="mb-4">
                                We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookies through your browser settings.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">6. Your Rights</h2>
                            <p className="mb-4">You have the right to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Access your personal information</li>
                                <li>Correct inaccurate data</li>
                                <li>Request deletion of your data</li>
                                <li>Opt-out of marketing communications</li>
                                <li>Lodge a complaint with a supervisory authority</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">7. Children's Privacy</h2>
                            <p>
                                Our services are not directed to children under 13. We do not knowingly collect personal information from children under 13.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">8. Changes to This Policy</h2>
                            <p>
                                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">9. Contact Us</h2>
                            <p className="mb-4">
                                If you have any questions about this Privacy Policy, please contact us:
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

export default PrivacyPolicy;
