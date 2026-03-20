import { useState, useCallback } from 'react';

export interface TaskStep {
  id: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  result?: unknown;
  error?: string;
}

export interface AgenticTask {
  id: string;
  description: string;
  steps: TaskStep[];
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  result?: unknown;
  createdAt: Date;
}

interface UseAgenticBrowsingReturn {
  currentTask: AgenticTask | null;
  isExecuting: boolean;
  executeTask: (description: string) => Promise<void>;
  cancelTask: () => void;
  taskHistory: AgenticTask[];
}

export function useAgenticBrowsing(): UseAgenticBrowsingReturn {
  const [currentTask, setCurrentTask] = useState<AgenticTask | null>(null);
  const [taskHistory, setTaskHistory] = useState<AgenticTask[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);

  const parseTask = (description: string): TaskStep[] => {
    // Parse natural language into executable steps
    const steps: TaskStep[] = [];
    
    if (description.toLowerCase().includes('book') && description.toLowerCase().includes('flight')) {
      steps.push(
        { id: '1', description: 'Search for flight options', status: 'pending' },
        { id: '2', description: 'Filter by airline preferences', status: 'pending' },
        { id: '3', description: 'Compare prices and schedules', status: 'pending' },
        { id: '4', description: 'Select best option', status: 'pending' },
        { id: '5', description: 'Fill booking form', status: 'pending' }
      );
    } else if (description.toLowerCase().includes('summarize')) {
      steps.push(
        { id: '1', description: 'Extract page content', status: 'pending' },
        { id: '2', description: 'Identify key sections', status: 'pending' },
        { id: '3', description: 'Generate summary', status: 'pending' }
      );
    } else if (description.toLowerCase().includes('research')) {
      steps.push(
        { id: '1', description: 'Identify search terms', status: 'pending' },
        { id: '2', description: 'Search multiple sources', status: 'pending' },
        { id: '3', description: 'Extract relevant information', status: 'pending' },
        { id: '4', description: 'Synthesize findings', status: 'pending' }
      );
    } else if (description.toLowerCase().includes('write code')) {
      steps.push(
        { id: '1', description: 'Understand requirements', status: 'pending' },
        { id: '2', description: 'Generate code solution', status: 'pending' },
        { id: '3', description: 'Test and debug', status: 'pending' }
      );
    } else {
      // Generic task steps
      steps.push(
        { id: '1', description: 'Analyze request', status: 'pending' },
        { id: '2', description: 'Execute action', status: 'pending' },
        { id: '3', description: 'Verify results', status: 'pending' }
      );
    }
    
    return steps;
  };

  const executeStep = useCallback(async (step: TaskStep): Promise<{ success: boolean; result?: unknown; error?: string }> => {
    // Simulate step execution with delays
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    // Simulate different outcomes based on step type
    if (step.description.includes('search')) {
      return {
        success: true,
        result: `Found 5 relevant results for "${step.description}"`
      };
    } else if (step.description.includes('filter') || step.description.includes('compare')) {
      return {
        success: true,
        result: `Processed and compared available options`
      };
    } else if (step.description.includes('select')) {
      return {
        success: true,
        result: `Selected optimal option based on criteria`
      };
    } else if (step.description.includes('fill') || step.description.includes('generate')) {
      return {
        success: true,
        result: `Successfully ${step.description.toLowerCase()}`
      };
    } else if (step.description.includes('test') || step.description.includes('verify')) {
      // Simulate occasional test failures
      if (Math.random() > 0.8) {
        return {
          success: false,
          error: 'Test failed: found minor issues that need fixing'
        };
      }
      return {
        success: true,
        result: 'All tests passed successfully'
      };
    } else {
      return {
        success: true,
        result: `Completed: ${step.description}`
      };
    }
  }, []);

  const executeTask = useCallback(async (description: string) => {
    const task: AgenticTask = {
      id: Date.now().toString(),
      description,
      steps: parseTask(description),
      status: 'in_progress',
      createdAt: new Date()
    };

    setCurrentTask(task);
    setIsExecuting(true);

    try {
      const updatedSteps = [...task.steps];
      
      for (let i = 0; i < updatedSteps.length; i++) {
        const step = updatedSteps[i];
        
        // Update step status to in_progress
        step.status = 'in_progress';
        setCurrentTask(prev => prev ? { ...prev, steps: updatedSteps } : null);
        
        // Execute the step
        const result = await executeStep(step);
        
        if (result.success) {
          step.status = 'completed';
          step.result = result.result;
        } else {
          step.status = 'failed';
          step.error = result.error;
          
          // Stop execution on failure
          setCurrentTask(prev => prev ? { ...prev, status: 'failed', steps: updatedSteps } : null);
          setTaskHistory(prev => [...prev, { ...task, status: 'failed', steps: updatedSteps }]);
          setIsExecuting(false);
          return;
        }
        
        // Update task with completed step
        setCurrentTask(prev => prev ? { ...prev, steps: updatedSteps } : null);
      }
      
      // Mark task as completed
      const completedTask = { ...task, status: 'completed' as const, steps: updatedSteps };
      setCurrentTask(completedTask);
      setTaskHistory(prev => [...prev, completedTask]);
      
    } catch {
      const failedTask = { ...task, status: 'failed' as const };
      setCurrentTask(failedTask);
      setTaskHistory(prev => [...prev, failedTask]);
    } finally {
      setIsExecuting(false);
    }
  }, [executeStep]);

  const cancelTask = useCallback(() => {
    if (currentTask && currentTask.status === 'in_progress') {
      const cancelledTask = { ...currentTask, status: 'failed' as const };
      setCurrentTask(cancelledTask);
      setTaskHistory(prev => [...prev, cancelledTask]);
      setIsExecuting(false);
    }
  }, [currentTask]);

  return {
    currentTask,
    isExecuting,
    executeTask,
    cancelTask,
    taskHistory,
  };
}
