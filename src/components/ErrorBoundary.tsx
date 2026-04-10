import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    (this as any).state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if ((this as any).state.hasError) {
      return (
        <div className="min-h-screen bg-primary-bg flex items-center justify-center p-6">
          <div className="neumorphic-card p-10 max-w-md w-full text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 neumorphic-inset rounded-3xl mb-8">
              <AlertTriangle className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-3xl font-black tracking-tighter text-text-primary mb-3 uppercase">Something went wrong</h2>
            <p className="text-text-secondary font-medium text-sm mb-10 leading-relaxed">
              We encountered an unexpected error. This might be due to a connection issue or a temporary glitch.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="cta-button w-full py-4 flex items-center justify-center gap-3"
            >
              <RefreshCcw className="w-5 h-5" />
              <span>RELOAD APPLICATION</span>
            </button>
            {process.env.NODE_ENV === 'development' && (
              <div className="mt-10 p-5 neumorphic-inset rounded-2xl text-left text-[10px] text-red-500/80 overflow-auto max-h-40 font-mono leading-relaxed">
                <p className="font-bold uppercase tracking-widest mb-2 opacity-60">Error Details:</p>
                {(this as any).state.error?.message}
              </div>
            )}
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}

export default ErrorBoundary;
