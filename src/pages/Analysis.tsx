
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SharpeRatioChart } from "@/components/analysis/SharpeRatioChart";
import { Rule72Chart } from "@/components/analysis/Rule72Chart";
import { MonteCarloSimulation } from "@/components/analysis/MonteCarloSimulation";
import { useFinancialSettings } from "@/context/FinancialSettingsContext";
import { formatCurrency } from "@/utils/currencyUtils";

export default function Analysis() {
  const { settings } = useFinancialSettings();
  const [monteCarloDemoData] = useState({
    initialPortfolioValue: 375000 * 83.5,
    monthlyContribution: 2500 * 83.5,
    yearsToProject: 20,
    targetAmount: 1250000 * 83.5,
  });

  // Force currency to INR if not already set
  React.useEffect(() => {
    if (settings.currency !== "INR") {
      // If there's an updateSettings function in the context, use it
      if ('updateSettings' in useFinancialSettings()) {
        const { updateSettings } = useFinancialSettings();
        updateSettings({ currency: "INR" });
      }
    }
  }, [settings]);

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Investment Analysis</h1>
          <p className="text-muted-foreground mt-1">
            Advanced analysis and projection tools for your investment portfolio
          </p>
        </div>
      </div>
      
      <Tabs defaultValue="monte-carlo">
        <TabsList className="mb-4">
          <TabsTrigger value="monte-carlo">Monte Carlo Simulation</TabsTrigger>
          <TabsTrigger value="portfolio-metrics">Portfolio Metrics</TabsTrigger>
          <TabsTrigger value="rule-72">Rule of 72</TabsTrigger>
        </TabsList>
        
        <TabsContent value="monte-carlo">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Portfolio Simulation</CardTitle>
              <CardDescription>
                Monte Carlo simulation to project possible outcomes of your investment strategy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MonteCarloSimulation 
                initialPortfolioValue={monteCarloDemoData.initialPortfolioValue}
                monthlyContribution={monteCarloDemoData.monthlyContribution}
                yearsToProject={monteCarloDemoData.yearsToProject}
                targetAmount={monteCarloDemoData.targetAmount}
              />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Simulation Parameters</CardTitle>
                <CardDescription>Understanding the Monte Carlo inputs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Initial Portfolio</div>
                      <div className="font-medium text-lg">
                        {formatCurrency(monteCarloDemoData.initialPortfolioValue, settings.currency)}
                      </div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Monthly Contribution</div>
                      <div className="font-medium text-lg">
                        {formatCurrency(monteCarloDemoData.monthlyContribution, settings.currency)}
                      </div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Projection Years</div>
                      <div className="font-medium text-lg">{monteCarloDemoData.yearsToProject} years</div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Target Amount</div>
                      <div className="font-medium text-lg">
                        {formatCurrency(monteCarloDemoData.targetAmount, settings.currency)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-sm text-muted-foreground pt-2">
                    <p className="mb-2">The Monte Carlo simulation runs thousands of possible scenarios based on historical market returns and volatility. Each simulation varies the:</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>Annual return (varying around the mean)</li>
                      <li>Volatility (market ups and downs)</li>
                      <li>Sequence of returns (when good and bad years occur)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Interpreting Results</CardTitle>
                <CardDescription>How to understand the simulation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border rounded-lg p-3">
                  <div className="text-sm font-medium">Success Probability</div>
                  <p className="text-xs text-muted-foreground">The percentage of simulations where your portfolio reaches the target amount by the end of the projection period.</p>
                </div>
                
                <div className="border rounded-lg p-3">
                  <div className="text-sm font-medium">Median Outcome</div>
                  <p className="text-xs text-muted-foreground">The middle result from all simulations. 50% of simulations perform better and 50% perform worse than this value.</p>
                </div>
                
                <div className="border rounded-lg p-3">
                  <div className="text-sm font-medium">10th/90th Percentiles</div>
                  <p className="text-xs text-muted-foreground">Represent the range where 80% of all outcomes fall. The 10th percentile is a "poor performance" scenario, while the 90th is an "excellent performance" scenario.</p>
                </div>
                
                <div className="border rounded-lg p-3 bg-muted/30">
                  <div className="text-sm font-medium">Recommended Action</div>
                  <p className="text-xs text-muted-foreground">If your success probability is below 70%, consider increasing contributions, extending your timeline, or adjusting your target amount.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="portfolio-metrics">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Risk-Return Analysis</CardTitle>
              <CardDescription>
                Sharpe ratio and efficient frontier analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <SharpeRatioChart />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>What is Sharpe Ratio?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The Sharpe ratio measures the performance of an investment compared to a risk-free asset, 
                  after adjusting for its risk. The higher the Sharpe ratio, the better the investment's 
                  risk-adjusted performance.
                </p>
                <div className="mt-4 p-3 bg-muted rounded-md text-sm">
                  <p className="font-medium">Formula:</p>
                  <p className="mt-2">Sharpe Ratio = (Rp - Rf) / σp</p>
                  <ul className="mt-2 space-y-1">
                    <li>Rp = Portfolio return</li>
                    <li>Rf = Risk-free rate</li>
                    <li>σp = Portfolio standard deviation</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="font-medium">100% Bonds</span>
                        <span>Sharpe: 0.30</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Lower risk, lower return</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="font-medium">60/40 Portfolio</span>
                        <span>Sharpe: 0.80</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Balanced risk and return</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="font-medium">Your Portfolio</span>
                        <span>Sharpe: 0.85</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Optimized risk-adjusted return</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Optimization Opportunities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Add international exposure to increase diversification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Consider increasing bond allocation during high volatility periods</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Review portfolio correlation to ensure true diversification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Implement a regular rebalancing schedule to maintain risk profile</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="rule-72">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Rule of 72</CardTitle>
              <CardDescription>
                Estimate how long it takes for an investment to double at a fixed annual rate of return
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <Rule72Chart />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>About the Rule of 72</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The Rule of 72 is a simple way to determine how long an investment will take to double given a fixed annual rate of return. 
                  Simply divide 72 by the annual rate of return. For example, if your investment earns 8% annually, it will double in approximately 9 years (72 ÷ 8 = 9).
                </p>
                
                <div className="mt-4 p-3 bg-muted rounded-md">
                  <h3 className="font-medium text-sm">Examples:</h3>
                  <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                    <div>
                      <p>At 4% return:</p>
                      <p className="font-medium">18 years to double</p>
                    </div>
                    <div>
                      <p>At 8% return:</p>
                      <p className="font-medium">9 years to double</p>
                    </div>
                    <div>
                      <p>At 12% return:</p>
                      <p className="font-medium">6 years to double</p>
                    </div>
                    <div>
                      <p>At 6% return:</p>
                      <p className="font-medium">12 years to double</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Practical Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>
                      <span className="font-medium">Quick Mental Math:</span> Estimate investment growth without complex calculations
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>
                      <span className="font-medium">Comparing Investments:</span> Quickly compare how fast different investments will grow
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>
                      <span className="font-medium">Understanding Inflation:</span> Estimate how quickly money loses purchasing power
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>
                      <span className="font-medium">Setting Expectations:</span> Set realistic timeframes for your investment goals
                    </span>
                  </li>
                </ul>
                
                <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 rounded-md">
                  <h3 className="font-medium text-sm text-yellow-800 dark:text-yellow-400">Limitations</h3>
                  <p className="mt-1 text-xs text-yellow-700 dark:text-yellow-500">
                    The Rule of 72 is an approximation and works best for interest rates between 6% and 10%. 
                    It also assumes returns are compounded annually and doesn't account for taxes, fees, or irregular contributions.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
