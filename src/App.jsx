import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowRight, Search, BarChart3, Target, CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react'
import logo from './assets/logo.png'
import Blog from './components/Blog.jsx'
import BlogPost from './components/BlogPost.jsx'
import './App.css'

const Header = () => {
  const location = useLocation()
  
  return (
    <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Pryme LLM SEO" className="h-8 w-8 logo-hover" />
          <span className="text-xl font-bold text-primary">Pryme LLM SEO</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
          <Link to="/blog" className={`text-sm font-medium hover:text-primary transition-colors ${location.pathname.startsWith('/blog') ? 'text-primary' : ''}`}>
            Blog
          </Link>
          <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
        </nav>
        <Button className="bg-primary hover:bg-primary/90">
          Get Started
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}

const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-4 hero-gradient">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
            The Future of SEO is Here
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Get Found in AI Search
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Stop experimenting with AI. Start succeeding with Pryme LLM SEO.
          </p>
          <p className="text-lg text-muted-foreground mb-10 max-w-3xl mx-auto">
            Maximize visibility, generate winning content, and measure performance in AI search with Pryme, 
            the only LLM optimization solution with end-to-end AI visibility workflows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
              Start Your Free Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Your Brand is Invisible in AI Search</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Traditional SEO doesn't work for Large Language Models. While you're optimizing for Google, 
            your competitors are already dominating ChatGPT, Claude, and other AI assistants.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-destructive mb-2">73%</div>
                <p className="text-sm text-muted-foreground">of users now prefer AI assistants for research</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-destructive mb-2">0%</div>
                <p className="text-sm text-muted-foreground">visibility in LLMs without optimization</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary mb-2">300%</div>
                <p className="text-sm text-muted-foreground">increase in AI search queries this year</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Overview */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Complete LLM SEO Solution</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three core pillars to dominate AI search and stay ahead of the competition
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Maximize Visibility</CardTitle>
                <CardDescription>
                  Optimize your content and brand presence for AI discovery across all major LLMs
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Generate Winning Content</CardTitle>
                <CardDescription>
                  Create AI-optimized content that gets cited and recommended by language models
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <BarChart3 className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Measure Performance</CardTitle>
                <CardDescription>
                  Track your AI search performance with comprehensive analytics and reporting
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our LLM SEO Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions to establish your dominance in AI search
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow service-card">
              <CardHeader>
                <Search className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">LLM SEO Audit</CardTitle>
                <CardDescription>
                  Comprehensive assessment of your current AI search visibility
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Learn More</Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow service-card">
              <CardHeader>
                <Zap className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Content Optimization</CardTitle>
                <CardDescription>
                  AI-focused content strategy and optimization
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Learn More</Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow service-card">
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Performance Tracking</CardTitle>
                <CardDescription>
                  Advanced analytics and reporting for AI search
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Learn More</Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow service-card">
              <CardHeader>
                <Shield className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Ongoing Management</CardTitle>
                <CardDescription>
                  Full-service LLM SEO management and optimization
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Learn More</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Pryme */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Established Brands Choose Pryme</h2>
            <p className="text-lg text-muted-foreground">
              The only LLM optimization solution with end-to-end AI visibility workflows
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">End-to-end AI visibility workflows</h3>
                  <p className="text-muted-foreground">Complete solution from audit to optimization</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Proven methodology</h3>
                  <p className="text-muted-foreground">Battle-tested strategies that deliver results</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Expert team</h3>
                  <p className="text-muted-foreground">Specialists in AI and language model optimization</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Measurable results</h3>
                  <p className="text-muted-foreground">Track your progress with detailed analytics</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Latest LLM SEO Insights</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay updated with the latest strategies, case studies, and industry insights
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="hover:shadow-lg transition-shadow service-card">
              <CardHeader>
                <Badge className="mb-2 w-fit bg-blue-100 text-blue-800">LLM SEO Strategy</Badge>
                <CardTitle className="text-lg">The Complete Guide to LLM SEO in 2024</CardTitle>
                <CardDescription>
                  Everything you need to know about optimizing your content for Large Language Models.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow service-card">
              <CardHeader>
                <Badge className="mb-2 w-fit bg-green-100 text-green-800">Case Studies</Badge>
                <CardTitle className="text-lg">How TechCorp Increased AI Search Visibility by 300%</CardTitle>
                <CardDescription>
                  A detailed case study showing measurable results from our LLM SEO strategies.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow service-card">
              <CardHeader>
                <Badge className="mb-2 w-fit bg-red-100 text-red-800">Research & Data</Badge>
                <CardTitle className="text-lg">ChatGPT vs Claude vs Gemini: Citation Analysis</CardTitle>
                <CardDescription>
                  Comprehensive research on how different AI models handle brand citations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
          <div className="text-center">
            <Link to="/blog">
              <Button variant="outline" size="lg">
                View All Articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Dominate AI Search?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join established brands who are already winning in AI search.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Get Your Free LLM SEO Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary">
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src={logo} alt="Pryme LLM SEO" className="h-6 w-6" />
                <span className="font-bold text-primary">Pryme LLM SEO</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Get Found in AI Search
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">LLM SEO Audit</a></li>
                <li><a href="#" className="hover:text-primary">Content Optimization</a></li>
                <li><a href="#" className="hover:text-primary">Performance Tracking</a></li>
                <li><a href="#" className="hover:text-primary">Ongoing Management</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
                <li><a href="#" className="hover:text-primary">Case Studies</a></li>
                <li><a href="#" className="hover:text-primary">LLM SEO Quiz</a></li>
                <li><a href="#" className="hover:text-primary">Whitepapers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">About</a></li>
                <li><a href="#" className="hover:text-primary">Contact</a></li>
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Pryme LLM SEO. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
        <Analytics />
      </div>
    </Router>
  )
}

export default App

