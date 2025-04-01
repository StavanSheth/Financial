
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lightbulb, BookOpen, MessageSquare, ArrowRight } from "lucide-react";

const Learning = () => {
  return (
    <div className="container mx-auto space-y-8 py-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Learning Hub</h1>
        <p className="text-muted-foreground mt-1">
          Resources to help you on your financial independence journey
        </p>
      </div>
      
      <Tabs defaultValue="articles" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="guides">FIRE Guides</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
        </TabsList>
        
        <TabsContent value="articles" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant="outline">{article.category}</Badge>
                    <Lightbulb className="h-4 w-4 text-fire-500" />
                  </div>
                  <CardTitle className="mt-2">{article.title}</CardTitle>
                  <CardDescription>{article.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">
                    {article.excerpt}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">Read Article</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="guides" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guides.map((guide, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant={guide.level === "Beginner" ? "outline" : guide.level === "Intermediate" ? "secondary" : "default"}>
                      {guide.level}
                    </Badge>
                    <BookOpen className="h-4 w-4 text-fire-500" />
                  </div>
                  <CardTitle className="mt-2">{guide.title}</CardTitle>
                  <CardDescription>{guide.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="space-y-2">
                    {guide.chapters.map((chapter, chIndex) => (
                      <div key={chIndex} className="flex items-center text-sm">
                        <ArrowRight className="h-3 w-3 mr-2 text-muted-foreground" />
                        <span>{chapter}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Start Learning</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="community" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Discussion Forums</CardTitle>
              <CardDescription>
                Join conversations with others on their journey to financial independence
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forums.map((forum, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{forum.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{forum.description}</p>
                      </div>
                      <Badge>{forum.posts} posts</Badge>
                    </div>
                    <div className="flex items-center mt-4 justify-between">
                      <div className="flex items-center">
                        <MessageSquare className="h-4 w-4 mr-2 text-fire-500" />
                        <span className="text-xs text-muted-foreground">{forum.lastPost}</span>
                      </div>
                      <Button variant="ghost" size="sm">View Forum</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Sample data
const articles = [
  {
    title: "The 4% Rule Explained",
    description: "Understanding the safe withdrawal rate",
    excerpt: "The 4% rule suggests that you can safely withdraw 4% of your nest egg in your first year of retirement, then adjust for inflation each subsequent year...",
    category: "FIRE Basics"
  },
  {
    title: "Tax Optimization Strategies",
    description: "Minimize taxes on your FIRE journey",
    excerpt: "Proper tax planning can significantly accelerate your path to financial independence. This article explores tax-advantaged accounts, tax-loss harvesting...",
    category: "Advanced"
  },
  {
    title: "Building Multiple Income Streams",
    description: "Beyond your 9-5 job",
    excerpt: "Diversifying your income sources is crucial for accelerating your journey to financial independence. This article explores options like rental properties, dividends...",
    category: "Strategy"
  },
  {
    title: "Early Retirement Healthcare Options",
    description: "Covering healthcare before Medicare",
    excerpt: "One of the biggest challenges of early retirement is securing affordable healthcare coverage before Medicare eligibility at age 65...",
    category: "Planning"
  },
  {
    title: "The Psychology of FIRE",
    description: "Mental aspects of financial independence",
    excerpt: "Financial independence isn't just about the numbers – it's about your mindset. This article explores the psychological aspects of pursuing FIRE...",
    category: "Lifestyle"
  },
  {
    title: "Coast FIRE vs. Barista FIRE",
    description: "Exploring different FIRE paths",
    excerpt: "There are many ways to achieve financial independence. This article compares Coast FIRE (saving enough early so compound growth does the rest) and Barista FIRE...",
    category: "FIRE Basics"
  }
];

const guides = [
  {
    title: "FIRE Fundamentals",
    description: "Essential concepts for financial independence",
    level: "Beginner",
    chapters: [
      "What is FIRE?",
      "Calculating Your FIRE Number",
      "Creating a Savings Plan",
      "Investment Basics for FIRE"
    ]
  },
  {
    title: "Investment Strategies for FIRE",
    description: "Optimizing your investment approach",
    level: "Intermediate",
    chapters: [
      "Asset Allocation Principles",
      "Index Fund Investing",
      "Rebalancing Strategies",
      "Tax-Efficient Investing"
    ]
  },
  {
    title: "Advanced FIRE Techniques",
    description: "Strategies to accelerate your journey",
    level: "Advanced",
    chapters: [
      "Roth Conversion Ladders",
      "Real Estate Investing for FIRE",
      "Sequence of Returns Risk",
      "Geographic Arbitrage"
    ]
  },
  {
    title: "Post-FIRE Life Planning",
    description: "Preparing for life after financial independence",
    level: "Intermediate",
    chapters: [
      "Finding Purpose Beyond Work",
      "Healthcare Planning",
      "Estate Planning Basics",
      "Giving Back: Philanthropy & Volunteering"
    ]
  }
];

const forums = [
  {
    title: "General FIRE Discussion",
    description: "Open discussions about financial independence and early retirement",
    posts: 1284,
    lastPost: "Last post 2 hours ago"
  },
  {
    title: "Investment Strategies",
    description: "Discuss portfolio construction, asset allocation, and investment approaches",
    posts: 893,
    lastPost: "Last post 5 hours ago"
  },
  {
    title: "Frugality & Optimization",
    description: "Share tips for reducing expenses and optimizing your spending",
    posts: 762,
    lastPost: "Last post 1 day ago"
  },
  {
    title: "Real Estate for FIRE",
    description: "Discussions about using real estate to achieve financial independence",
    posts: 541,
    lastPost: "Last post 3 days ago"
  },
  {
    title: "Post-FIRE Life",
    description: "What happens after you achieve financial independence?",
    posts: 327,
    lastPost: "Last post 2 days ago"
  }
];

export default Learning;
