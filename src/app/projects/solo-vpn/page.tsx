'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Lock, Wifi, Server, Key, Eye, EyeOff, Activity, Cpu, HardDrive } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

// Animation Hook
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return { ref, isIntersecting };
};

// Animated Section Component
const AnimatedSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${className} ${
        isIntersecting
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Animated Card Component
const AnimatedCard = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        isIntersecting
          ? 'opacity-100 scale-100'
          : 'opacity-0 scale-95'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const features = [
  {
    icon: Shield,
    title: 'Advanced Security Protocols',
    description: 'Military-grade encryption with multiple security layers and protocols for maximum privacy protection',
    details: [
      'AES-256 bit encryption for data protection',
      'Multiple VPN protocols (OpenVPN, WireGuard, IKEv2)',
      'DNS leak prevention and kill switch functionality',
      'Military-grade encryption standards',
      'Perfect Forward Secrecy (PFS)',
      'No-log policy with privacy protection',
      'Advanced authentication methods',
      'Regular security audits and updates'
    ]
  },
  {
    icon: Wifi,
    title: 'High-Performance Connectivity',
    description: 'Optimized network protocols for fast, stable connections with minimal speed loss',
    details: [
      'High-speed servers in multiple locations',
      'Unlimited bandwidth with no throttling',
      'Automatic server selection for optimal performance',
      'Load balancing across server network',
      'Protocol optimization for different network types',
      'Ping reduction and latency improvement',
      'Connection stability monitoring',
      'Fallback server options for reliability'
    ]
  },
  {
    icon: Lock,
    title: 'Data Encryption & Privacy',
    description: 'Comprehensive data protection with end-to-end encryption and privacy-focused features',
    details: [
      'End-to-end encryption for all data transmission',
      'Secure DNS resolution to prevent leaks',
      'IP address masking and location hiding',
      'Split tunneling for selective protection',
      'Encrypted DNS queries',
      'Malware and phishing protection',
      'Ad-blocking capabilities',
      'Tracker prevention system'
    ]
  },
  {
    icon: Smartphone,
    title: 'Cross-Platform Support',
    description: 'Native Java Android application with optimized performance for mobile devices',
    details: [
      'Native Java development for Android',
      'Optimized for battery efficiency',
      'Background connection management',
      'Quick connect and disconnect features',
      'System integration with Android VPN service',
      'Widget support for quick access',
      'Notification system for connection status',
      'Automatic reconnection on network changes'
    ]
  },
  {
    icon: Server,
    title: 'Global Server Network',
    description: 'Extensive server infrastructure across multiple countries for optimal routing',
    details: [
      'Server locations in 50+ countries',
      'High-bandwidth server infrastructure',
      'Load-balanced server clusters',
      'Geo-optimized routing algorithms',
      'Server health monitoring system',
      'Automatic server load distribution',
      'Redundant server configurations',
      '24/7 server maintenance and updates'
    ]
  },
  {
    icon: Activity,
    title: 'Connection Monitoring',
    description: 'Real-time connection monitoring with detailed statistics and performance metrics',
    details: [
      'Real-time connection speed monitoring',
      'Data transfer statistics and usage tracking',
      'Connection uptime and stability metrics',
      'Server response time monitoring',
      'Protocol performance comparison',
      'Bandwidth usage analytics',
      'Connection quality assessment',
      'Historical connection data and trends'
    ]
  }
];

const techStack = [
  { category: 'Development Language', technology: 'Java Native (Android)' },
  { category: 'Network Protocols', technology: 'OpenVPN, WireGuard, IKEv2' },
  { category: 'Encryption', technology: 'AES-256, ChaCha20, Poly1305' },
  { category: 'Authentication', technology: 'SSL/TLS, Certificate Management' },
  { category: 'Database', technology: 'SQLite (Local Storage)' },
  { category: 'Networking', technology: 'Java Netty, Socket Programming' },
  { category: 'Security Libraries', technology: 'Bouncy Castle, Conscrypt' },
  { category: 'System Integration', technology: 'Android VPN Service API' },
  { category: 'Background Services', technology: 'Android Services & Foreground Services' },
  { category: 'UI Framework', technology: 'Android Native Views & Material Design' }
];

const securityFeatures = [
  {
    category: 'Encryption',
    features: [
      'AES-256 bit encryption for all data',
      'Multiple encryption protocols support',
      'Perfect Forward Secrecy (PFS)',
      'RSA 4096 bit key exchange',
      'SHA-256 hash algorithms'
    ]
  },
  {
    category: 'Privacy Protection',
    features: [
      'Strict no-log policy',
      'DNS leak prevention',
      'IPv6 leak protection',
      'WebRTC leak prevention',
      'Kill switch functionality',
      'Anonymous payment options'
    ]
  },
  {
    category: 'Network Security',
    features: [
      'Secure DNS resolution',
      'Malware protection',
      'Phishing protection',
      'Ad-blocking capabilities',
      'Tracker prevention',
      'Firewall integration'
    ]
  }
];

const projectStructure = `solo-vpn/
├── src/
│   ├── main/
│   │   ├── java/com/solovpn/
│   │   │   ├── activities/         # App activities and screens
│   │   │   ├── services/           # Background VPN service
│   │   │   ├── utils/              # Utility classes and helpers
│   │   │   ├── models/             # Data models and entities
│   │   │   ├── network/            # Network protocols and VPN logic
│   │   │   ├── security/           # Encryption and security features
│   │   │   └── ui/                 # UI components and views
│   │   ├── res/                    # Android resources
│   │   │   ├── layout/             # XML layout files
│   │   │   ├── values/             # Strings, colors, dimensions
│   │   │   ├── drawable/           # Icons and images
│   │   │   └── xml/                # Configuration files
│   │   └── AndroidManifest.xml     # App manifest and permissions
├── gradle/                         # Gradle build configuration
├── app/                           # Application-level configuration
├── build.gradle                   # Project build script
├── settings.gradle                # Gradle settings
└── README.md`;

const stats = [
  { label: 'Server Locations', value: '50+', icon: Globe },
  { label: 'Security Protocols', value: '5+', icon: Shield },
  { label: 'Encryption Level', value: '256-bit', icon: Lock },
  { label: 'Connection Speed', value: '1Gbps+', icon: Wifi },
  { label: 'Platform Support', value: 'Android', icon: Smartphone },
  { label: 'Uptime', value: '99.9%', icon: Activity }
];

export default function SoloVPNPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#141412] font-body text-[#f4f2ec]">
      {/* Hero Section */}
      <section className="border-b border-white/[0.13]">

        <div className="preview-wrap py-[clamp(48px,7vw,88px)]">
          <AnimatedSection>
            <div className="mb-8">
              <Link href="/selected-work" className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a8a49b] transition-colors hover:text-[#f2b33d]">
                <ArrowLeft className="h-4 w-4" />
                Back to Projects
              </Link>

              <p className="preview-label mb-6 text-[#e8262d]">Project — Security App</p>
              <div className="mb-8 flex flex-wrap items-center gap-2.5">
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Security App
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Native Android
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  High Performance
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">
                  Not on Play Store
                </Badge>
              </div>

              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                Solo VPN
              </h1>

              <p className="mb-8 max-w-3xl text-xl leading-relaxed text-[#a8a49b]">
                Java Native VPN application focusing on secure network protocols, data encryption, and high-performance connectivity.
              </p>
              <p className="mb-8 max-w-3xl text-lg leading-relaxed text-[#a8a49b]">
                Advanced VPN solution built with native Java for Android, featuring military-grade encryption, multiple security protocols,
                and optimized performance for secure and private internet browsing. Comprehensive security features with global server network
                and real-time connection monitoring.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Button
                  size="lg"
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  disabled
                >
                  <Play className="h-4 w-4 mr-2" />
                  Not Available on Play Store
                </Button>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Development Version Only
                </Badge>
              </div>
            </div>
          </AnimatedSection>

          {/* Stats Section */}
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-4 text-center transition-colors duration-300 hover:border-[#f2b33d]/60"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <stat.icon className="mx-auto mb-2 h-6 w-6 text-[#f2b33d]" />
                  <div className="font-heading text-2xl font-bold text-[#f4f2ec]">{stat.value}</div>
                  <div className="text-xs text-[#8a867e]">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-[76px] z-40 border-b border-white/[0.13] bg-[#141412]/90 backdrop-blur">
        <div className="preview-wrap">
          <div className="flex gap-4 overflow-x-auto pr-6 pt-4 sm:gap-8">
            {['overview', 'features', 'technology', 'security', 'architecture'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap border-b-2 pb-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors sm:text-xs ${
                  activeTab === tab
                    ? 'border-[#f2b33d] text-[#f2b33d]'
                    : 'border-transparent text-[#a8a49b] hover:text-[#f4f2ec]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-[clamp(48px,7vw,88px)]">
        <div className="preview-wrap">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">Project Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-[#a8a49b] leading-relaxed">
                      Solo VPN is a high-performance VPN application developed natively in Java for Android devices.
                      The application focuses on providing enterprise-grade security protocols, military-grade encryption,
                      and optimized network performance for secure and private internet access.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      Built with native Java development to ensure maximum performance and battery efficiency, the app features
                      multiple VPN protocols, global server infrastructure, and comprehensive security monitoring. While not currently
                      available on the Play Store, the development version demonstrates advanced VPN technology and security implementation.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">🌟 Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className={`w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0`}>
                            <feature.icon className="h-6 w-6 text-[#e8262d]" />
                          </div>
                          <div>
                            <h3 className="font-heading text-[#f4f2ec] font-semibold mb-2">{feature.title}</h3>
                            <p className="text-[#a8a49b] mb-2">{feature.description}</p>
                            <ul className="space-y-1 text-sm text-[#a8a49b]">
                              {feature.details.slice(0, 3).map((detail, detailIndex) => (
                                <li key={detailIndex}>• {detail}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Features Tab */}
          {activeTab === 'features' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Detailed Features</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none h-full hover:border-[#f2b33d]/60 transition-all duration-300">
                        <CardHeader>
                          <div className={`w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center mb-4`}>
                            <feature.icon className="h-6 w-6 text-[#e8262d]" />
                          </div>
                          <CardTitle className="font-heading text-[#f4f2ec] text-xl">{feature.title}</CardTitle>
                          <CardDescription className="text-[#a8a49b]">{feature.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {feature.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-start gap-2 text-sm">
                                <div className="w-1.5 h-1.5 bg-[#e8262d] rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-[#a8a49b]">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Technology Tab */}
          {activeTab === 'technology' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">🚀 Technology Stack</h2>
                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {techStack.map((item, index) => (
                        <div key={index} className="flex items-center justify-between rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-[#e8262d] rounded-full"></div>
                            <span className="font-medium text-[#a8a49b]">{item.category}</span>
                          </div>
                          <Badge variant="secondary" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">{item.technology}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">Technical Highlights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-medium">Native Development</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Java Native for Android optimization</li>
                          <li>• Android VPN Service API integration</li>
                          <li>• Background services for persistent connections</li>
                          <li>• Material Design UI components</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium">Network & Security</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Multiple VPN protocol support</li>
                          <li>• Advanced encryption libraries</li>
                          <li>• Custom network stack implementation</li>
                          <li>• Real-time connection monitoring</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">🔐 Security Features</h2>
                <div className="space-y-8">
                  {securityFeatures.map((category, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-2">{category.category}</CardTitle>
                        <CardDescription className="text-[#a8a49b]">Advanced security features for comprehensive protection</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                          {category.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-3 rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-3">
                              <Shield className="h-5 w-5 text-[#e8262d]" />
                              <span className="text-sm font-medium">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Architecture Tab */}
          {activeTab === 'architecture' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">🏗️ Project Architecture</h2>
                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">File Organization</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="border border-white/[0.13] bg-[#101010] p-4 rounded-[18px] font-mono text-sm overflow-x-auto">
                      <pre>{projectStructure}</pre>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">Key Components</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>Activities</strong> - App screens and navigation</li>
                        <li>• <strong>Services</strong> - Background VPN service</li>
                        <li>• <strong>Network</strong> - VPN protocols and logic</li>
                        <li>• <strong>Security</strong> - Encryption and authentication</li>
                        <li>• <strong>Utils</strong> - Helper functions</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">Android Integration</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>VPN Service</strong> - System-level integration</li>
                        <li>• <strong>Permissions</strong> - Network and system access</li>
                        <li>• <strong>Notifications</strong> - Connection status alerts</li>
                        <li>• <strong>Background Mode</strong> - Persistent connections</li>
                        <li>• <strong>Battery Optimization</strong> - Efficient resource usage</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">📱 Development Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                          Development Version
                        </Badge>
                        <span className="text-[#a8a49b]">Not available on Play Store</span>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-medium">Current Status</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Core VPN functionality implemented</li>
                          <li>• Multiple security protocols integrated</li>
                          <li>• Native Android VPN service working</li>
                          <li>• Encryption and security features complete</li>
                          <li>• Server connectivity established</li>
                          <li>• UI/UX design implemented</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-medium">Future Plans</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Play Store submission preparation</li>
                          <li>• Additional server locations</li>
                          <li>• Advanced security features</li>
                          <li>• Multi-platform expansion (iOS, Desktop)</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

    </div>
  );
}
