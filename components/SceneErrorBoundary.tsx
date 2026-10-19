"use client";

import { Component } from "react";
import type { ReactNode } from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { Button } from "./ui/Button";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** Estado de erro do ambiente 3D, com possibilidade de recuperação. */
export class SceneErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/85 p-6 backdrop-blur-sm">
          <div className="animate-fade-in w-full max-w-sm rounded-2xl border border-danger/30 bg-surface p-5 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-danger/15 text-danger">
              <TriangleAlert size={17} />
            </div>
            <h3 className="text-sm font-semibold">Problema no ambiente 3D</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              {this.state.error.message ||
                "Ocorreu um erro inesperado ao desenhar a cena."}
            </p>
            <Button
              variant="primary"
              icon={RefreshCw}
              className="mt-4"
              onClick={() => this.setState({ error: null })}
            >
              Tentar novamente
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
