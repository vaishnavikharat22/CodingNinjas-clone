import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TestingPanel = ({ 
  code,
  onTestComplete,
  className = '' 
}) => {
  const [testResults, setTestResults] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [testMode, setTestMode] = useState('unit'); // unit, integration, e2e
  const [coverage, setCoverage] = useState(null);
  const [selectedTest, setSelectedTest] = useState(null);

  const mockTestSuites = {
    unit: [
      {
        id: 1,
        name: "Counter Component Tests",
        description: "Test the basic functionality of the Counter component",
        tests: [
          {
            id: 1,
            name: "should render initial count as 0",
            status: "passed",
            duration: 12,
            assertion: "expect(screen.getByText('Counter: 0')).toBeInTheDocument()"
          },
          {
            id: 2,
            name: "should increment count when + button is clicked",
            status: "passed",
            duration: 8,
            assertion: "expect(screen.getByText('Counter: 1')).toBeInTheDocument()"
          },
          {
            id: 3,
            name: "should decrement count when - button is clicked",
            status: "failed",
            duration: 15,
            assertion: "expect(screen.getByText('Counter: -1')).toBeInTheDocument()",
            error: "Expected element with text \'Counter: -1\' not found. Found \'Counter: 0\' instead.",
            line: 23
          },
          {
            id: 4,
            name: "should handle multiple rapid clicks",
            status: "passed",
            duration: 25,
            assertion: "expect(finalCount).toBe(5)"
          }
        ]
      }
    ],
    integration: [
      {
        id: 2,
        name: "Component Integration Tests",
        description: "Test component interactions and data flow",
        tests: [
          {
            id: 5,
            name: "should update parent state when counter changes",
            status: "passed",
            duration: 18,
            assertion: "expect(mockCallback).toHaveBeenCalledWith(1)"
          },
          {
            id: 6,
            name: "should persist state across re-renders",
            status: "pending",
            duration: 0,
            assertion: "expect(component.state.count).toBe(3)"
          }
        ]
      }
    ],
    e2e: [
      {
        id: 3,
        name: "End-to-End User Flows",
        description: "Test complete user interactions",
        tests: [
          {
            id: 7,
            name: "user can interact with counter in browser",
            status: "passed",
            duration: 1200,
            assertion: "Browser automation test completed successfully"
          }
        ]
      }
    ]
  };

  const mockCoverage = {
    statements: 85.7,
    branches: 78.3,
    functions: 92.1,
    lines: 87.4
  };

  useEffect(() => {
    setCoverage(mockCoverage);
  }, []);

  const runTests = async () => {
    setIsRunning(true);
    setTestResults([]);

    const currentSuite = mockTestSuites?.[testMode]?.[0];
    
    // Simulate running tests with delays
    for (let i = 0; i < currentSuite?.tests?.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setTestResults(prev => [...prev, {
        ...currentSuite?.tests?.[i],
        timestamp: new Date()
      }]);
    }

    setIsRunning(false);
    onTestComplete?.(testResults);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'passed': return { icon: 'CheckCircle', color: 'text-accent' };
      case 'failed': return { icon: 'XCircle', color: 'text-red-500' };
      case 'pending': return { icon: 'Clock', color: 'text-brand-amber' };
      case 'skipped': return { icon: 'Minus', color: 'text-muted-foreground' };
      default: return { icon: 'Circle', color: 'text-muted-foreground' };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'passed': return 'bg-accent/10 text-accent border-accent/20';
      case 'failed': return 'bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800';
      case 'pending': return 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getCoverageColor = (percentage) => {
    if (percentage >= 90) return 'text-accent';
    if (percentage >= 70) return 'text-brand-amber';
    return 'text-red-500';
  };

  const testModes = [
    { id: 'unit', name: 'Unit Tests', icon: 'Zap', description: 'Test individual components' },
    { id: 'integration', name: 'Integration', icon: 'Link', description: 'Test component interactions' },
    { id: 'e2e', name: 'E2E Tests', icon: 'Globe', description: 'Test complete user flows' }
  ];

  const currentSuite = mockTestSuites?.[testMode]?.[0];
  const passedTests = testResults?.filter(test => test?.status === 'passed')?.length;
  const failedTests = testResults?.filter(test => test?.status === 'failed')?.length;
  const totalTests = currentSuite?.tests?.length || 0;

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Testing Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="TestTube" size={16} className="text-brand-cyan" />
            <span className="text-sm font-medium text-foreground">Automated Testing</span>
          </div>
          
          <Button
            variant="default"
            size="sm"
            onClick={runTests}
            loading={isRunning}
            iconName="Play"
            iconPosition="left"
            className="bg-accent hover:bg-accent/90"
          >
            Run Tests
          </Button>
        </div>

        {/* Test Mode Tabs */}
        <div className="flex space-x-1 mb-4">
          {testModes?.map(mode => (
            <button
              key={mode?.id}
              onClick={() => setTestMode(mode?.id)}
              className={`
                flex items-center space-x-2 px-3 py-2 rounded-md text-xs font-medium transition-colors
                ${testMode === mode?.id 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
            >
              <Icon name={mode?.icon} size={12} />
              <span>{mode?.name}</span>
            </button>
          ))}
        </div>

        {/* Test Results Summary */}
        {testResults?.length > 0 && (
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-accent">{passedTests}</div>
              <div className="text-xs text-muted-foreground">Passed</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-red-500">{failedTests}</div>
              <div className="text-xs text-muted-foreground">Failed</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-foreground">{totalTests}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
          </div>
        )}
      </div>
      {/* Test Suite Info */}
      {currentSuite && (
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground mb-1">
            {currentSuite?.name}
          </h3>
          <p className="text-xs text-muted-foreground">
            {currentSuite?.description}
          </p>
        </div>
      )}
      {/* Test Results */}
      <div className="max-h-64 overflow-y-auto">
        {isRunning ? (
          <div className="p-4 space-y-3">
            {currentSuite?.tests?.map((test, index) => (
              <div key={test?.id} className="flex items-center space-x-3">
                <div className="w-4 h-4">
                  {index < testResults?.length ? (
                    <Icon 
                      name={getStatusIcon(testResults?.[index]?.status)?.icon} 
                      size={16} 
                      className={getStatusIcon(testResults?.[index]?.status)?.color} 
                    />
                  ) : index === testResults?.length ? (
                    <div className="w-4 h-4 border-2 border-brand-cyan border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <div className="w-4 h-4 bg-muted rounded-full" />
                  )}
                </div>
                <span className="text-sm text-muted-foreground">
                  {test?.name}
                </span>
              </div>
            ))}
          </div>
        ) : testResults?.length > 0 ? (
          <div className="p-4 space-y-2">
            {testResults?.map(test => (
              <div
                key={test?.id}
                onClick={() => setSelectedTest(selectedTest === test?.id ? null : test?.id)}
                className={`
                  p-3 rounded-lg border cursor-pointer transition-all duration-200
                  ${getStatusColor(test?.status)}
                  ${selectedTest === test?.id ? 'ring-2 ring-primary' : ''}
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={getStatusIcon(test?.status)?.icon} 
                      size={14} 
                      className={getStatusIcon(test?.status)?.color} 
                    />
                    <span className="text-sm font-medium">
                      {test?.name}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Icon name="Clock" size={12} />
                    <span>{test?.duration}ms</span>
                  </div>
                </div>

                {selectedTest === test?.id && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <div className="space-y-2">
                      <div>
                        <span className="text-xs font-medium text-muted-foreground">Assertion:</span>
                        <pre className="text-xs bg-muted/50 p-2 rounded mt-1 overflow-x-auto">
                          {test?.assertion}
                        </pre>
                      </div>
                      
                      {test?.error && (
                        <div>
                          <span className="text-xs font-medium text-red-600">Error:</span>
                          <div className="text-xs text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded mt-1">
                            {test?.error}
                            {test?.line && (
                              <div className="mt-1 text-xs text-muted-foreground">
                                Line {test?.line}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center">
            <Icon name="TestTube" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-sm font-medium text-foreground mb-2">
              Ready to Test Your Code
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Click "Run Tests" to validate your implementation against the test suite.
            </p>
            <div className="text-xs text-muted-foreground">
              Current mode: <span className="font-medium text-foreground">{testModes?.find(m => m?.id === testMode)?.name}</span>
            </div>
          </div>
        )}
      </div>
      {/* Code Coverage */}
      {coverage && testResults?.length > 0 && (
        <div className="border-t border-border p-4">
          <h4 className="text-sm font-semibold text-foreground mb-3">Code Coverage</h4>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(coverage)?.map(([key, value]) => (
              <div key={key} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground capitalize">{key}</span>
                  <span className={`font-medium ${getCoverageColor(value)}`}>
                    {value}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      value >= 90 ? 'bg-accent' : value >= 70 ? 'bg-brand-amber' : 'bg-red-500'
                    }`}
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Testing Tips */}
      <div className="border-t border-border p-4 bg-muted/10">
        <div className="flex items-start space-x-2">
          <Icon name="Lightbulb" size={14} className="text-brand-amber mt-0.5 flex-shrink-0" />
          <div className="text-xs text-muted-foreground">
            <span className="font-medium">Testing Tip:</span> Write tests that cover edge cases and user interactions. 
            Aim for at least 80% code coverage for production-ready code.
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestingPanel;