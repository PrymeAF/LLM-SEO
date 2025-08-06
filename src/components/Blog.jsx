import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Search, Calendar, Clock, ArrowRight, User, Tag } from 'lucide-react'

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'LLM SEO Strategy', 'Case Studies', 'Industry News', 'Tools & Resources', 'Research & Data']

  const blogPosts = [
    {
      id: 1,
      title: "The Complete Guide to LLM SEO in 2024",
      excerpt: "Everything you need to know about optimizing your content for Large Language Models and AI search engines.",
      category: "LLM SEO Strategy",
      author: "Sarah Chen",
      date: "2024-01-15",
      readTime: "12 min read",
      featured: true,
      tags: ["SEO", "AI", "Strategy", "Guide"]
    },
    {
      id: 2,
      title: "How TechCorp Increased AI Search Visibility by 300%",
      excerpt: "A detailed case study showing how we helped a Fortune 500 company dominate AI search results.",
      category: "Case Studies",
      author: "Michael Rodriguez",
      date: "2024-01-10",
      readTime: "8 min read",
      featured: true,
      tags: ["Case Study", "Results", "B2B"]
    },
    {
      id: 3,
      title: "5 LLM SEO Mistakes That Are Killing Your AI Visibility",
      excerpt: "Common pitfalls that prevent brands from appearing in AI search results and how to avoid them.",
      category: "LLM SEO Strategy",
      author: "Alex Thompson",
      date: "2024-01-08",
      readTime: "6 min read",
      featured: false,
      tags: ["Mistakes", "Tips", "Optimization"]
    },
    {
      id: 4,
      title: "ChatGPT vs Claude vs Gemini: Which AI Cites Your Brand?",
      excerpt: "Comprehensive analysis of how different AI models handle brand citations and recommendations.",
      category: "Research & Data",
      author: "Dr. Emily Watson",
      date: "2024-01-05",
      readTime: "10 min read",
      featured: false,
      tags: ["Research", "AI Models", "Analysis"]
    },
    {
      id: 5,
      title: "The Future of Search: Why Traditional SEO Isn't Enough",
      excerpt: "Industry insights on the shift from traditional search engines to AI-powered assistants.",
      category: "Industry News",
      author: "David Kim",
      date: "2024-01-03",
      readTime: "7 min read",
      featured: false,
      tags: ["Future", "SEO", "Industry"]
    },
    {
      id: 6,
      title: "Essential Tools for LLM SEO Success",
      excerpt: "A curated list of tools and resources to help you optimize for AI search engines.",
      category: "Tools & Resources",
      author: "Lisa Park",
      date: "2024-01-01",
      readTime: "9 min read",
      featured: false,
      tags: ["Tools", "Resources", "Productivity"]
    }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredPosts = filteredPosts.filter(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

  const getCategoryColor = (category) => {
    const colors = {
      'LLM SEO Strategy': 'bg-blue-100 text-blue-800',
      'Case Studies': 'bg-green-100 text-green-800',
      'Industry News': 'bg-purple-100 text-purple-800',
      'Tools & Resources': 'bg-orange-100 text-orange-800',
      'Research & Data': 'bg-red-100 text-red-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Blog Hero Section */}
      <section className="py-16 px-4 hero-gradient">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
            Expert Insights & Resources
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            LLM SEO Insights & Resources
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stay ahead of the AI search revolution with expert insights, case studies, and actionable strategies
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="text-xs"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-lg transition-shadow service-card cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={getCategoryColor(post.category)}>
                        {post.category}
                      </Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    <CardTitle className="text-xl hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                        <Calendar className="h-4 w-4 ml-3 mr-1" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                      <Button variant="ghost" size="sm">
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            {selectedCategory === 'All' ? 'Latest Articles' : `${selectedCategory} Articles`}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow service-card cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getCategoryColor(post.category)}>
                      {post.category}
                    </Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <CardTitle className="text-lg hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                  <CardDescription>
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <User className="h-4 w-4 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {post.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="w-full">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('All')
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay Updated on LLM SEO</h2>
          <p className="text-xl mb-8 opacity-90">
            Get the latest insights, strategies, and case studies delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              className="bg-white text-black"
            />
            <Button variant="secondary" size="lg">
              Subscribe
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm opacity-75 mt-4">
            No spam. Unsubscribe anytime. Join 1,000+ LLM SEO professionals.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Blog

