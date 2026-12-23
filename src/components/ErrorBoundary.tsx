import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AzizLogo } from './AzizLogo';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled UI error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F0E6] px-6 text-center text-[#191D1B]">
          <AzizLogo size={64} variant="dark" />
          <h1 className="font-editorial text-3xl mt-6 text-[#123C32]">
            Something interrupted this view.
          </h1>
          <p className="mt-2 text-sm text-[#777B78] max-w-md">
            Please refresh the page or return to the home view.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2.5 bg-[#123C32] text-[#F5F0E6] text-sm cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
