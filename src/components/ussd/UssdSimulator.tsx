import { useState, useRef, useEffect, useCallback } from "react";
import { useSendUssd } from "../../hooks/useQueries";
import { RotateCcw, Send, Copy, Play, Clock } from "lucide-react";
import { useToast } from "../../context/ToastContext";
import type { UssdHistoryEntry } from "../../api/types";

export default function UssdSimulator() {
  const [input, setInput] = useState("");
  const [sessionId] = useState(() => `session-${Date.now()}`);
  const [menuState, setMenuState] = useState("main");
  const [history, setHistory] = useState<UssdHistoryEntry[]>([]);
  const [phoneNumber] = useState("0241234567");
  const [lastActivity, setLastActivity] = useState<Date | null>(null);
  const [isDemoRunning, setIsDemoRunning] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const demoTimeoutRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const sendUssd = useSendUssd();
  const { addToast } = useToast();

  const scrollToBottom = useCallback(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, scrollToBottom]);

  const handleSend = async (overrideInput?: string) => {
    const value = overrideInput ?? input.trim();
    if (!value) return;

    const req = {
      sessionId,
      phoneNumber,
      input: value,
      menuState,
    };

    setHistory((prev) => [
      ...prev.slice(-9),
      { timestamp: new Date(), input: value, response: "..." },
    ]);

    setInput("");
    setLastActivity(new Date());

    try {
      const res = await sendUssd.mutateAsync(req);
      setMenuState(res.menuState);
      setHistory((prev) =>
        prev.map((entry, i) =>
          i === prev.length - 1 ? { ...entry, response: res.response } : entry,
        ),
      );
    } catch {
      setHistory((prev) =>
        prev.map((entry, i) =>
          i === prev.length - 1
            ? { ...entry, response: "Error: Could not connect to server" }
            : entry,
        ),
      );
    }
  };

  const handleReset = () => {
    demoTimeoutRef.current.forEach((t) => clearTimeout(t));
    demoTimeoutRef.current = [];
    setHistory([]);
    setInput("");
    setMenuState("main");
    setLastActivity(null);
    setIsDemoRunning(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopySession = () => {
    navigator.clipboard.writeText(sessionId);
    addToast("info", `Session ID copied: ${sessionId}`);
  };

  const handleDemoScript = async () => {
    if (isDemoRunning) return;
    setIsDemoRunning(true);
    setHistory([]);
    setMenuState("main");

    const steps = ["*713#", "2", "3", "100", "1", "4"];
    const delays = [0, 1200, 1200, 1200, 1200, 1200];

    steps.reduce((acc, step, i) => {
      const timeout = setTimeout(async () => {
        const req = {
          sessionId,
          phoneNumber,
          input: step,
          menuState: i === 0 ? "main" : menuState,
        };

        setHistory((prev) => [
          ...prev.slice(-9),
          { timestamp: new Date(), input: step, response: "..." },
        ]);
        setLastActivity(new Date());

        try {
          const res = await sendUssd.mutateAsync(req);
          setMenuState(res.menuState);
          setHistory((prev) =>
            prev.map((entry, j) =>
              j === prev.length - 1
                ? { ...entry, response: res.response }
                : entry,
            ),
          );
        } catch {
          setHistory((prev) =>
            prev.map((entry, j) =>
              j === prev.length - 1
                ? { ...entry, response: "Error: Could not connect" }
                : entry,
            ),
          );
        }

        if (i === steps.length - 1) {
          setIsDemoRunning(false);
        }
      }, acc + delays[i]);

      demoTimeoutRef.current.push(timeout);
      return acc + delays[i];
    }, 0);
  };

  const quickCodes = ["*713#", "*713*1#", "*713*2#", "*713*3#", "*713*4#"];

  return (
    <div className="rounded-xl border border-white/10 bg-black overflow-hidden flex flex-col h-[520px]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0a0a0a] border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-mono text-gray-500 ml-2">
            USSD Terminal — *713#
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-xs text-emerald-400 font-mono">LIVE</span>
          <button
            onClick={handleCopySession}
            className="ml-2 p-1 rounded hover:bg-white/10 text-gray-500 hover:text-white transition-colors"
            title="Copy Session ID"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDemoScript}
            disabled={isDemoRunning}
            className={`p-1 rounded hover:bg-white/10 transition-colors ${
              isDemoRunning
                ? "text-emerald-400 animate-pulse"
                : "text-gray-500 hover:text-white"
            }`}
            title="Run Demo Script"
          >
            <Play className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleReset}
            className="p-1 rounded hover:bg-white/10 text-gray-500 hover:text-white transition-colors"
            title="Reset session"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={terminalRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm leading-relaxed"
      >
        {history.length === 0 && (
          <div className="text-gray-600">
            <p className="text-emerald-400 mb-2">
              Welcome to MOOLRE USSD Simulator
            </p>
            <p>Type a USSD code to begin (e.g. *713#)</p>
            <p className="mt-2 text-gray-700">Quick codes:</p>
            <ul className="mt-1 space-y-0.5 text-gray-600">
              <li>*713# — Main menu</li>
              <li>*713*1# — Join Group</li>
              <li>*713*2# — Check Balance</li>
              <li>*713*3# — Contribute</li>
              <li>*713*4# — Trust Score</li>
            </ul>
          </div>
        )}

        {history.map((entry, i) => (
          <div key={i} className="mb-3">
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="text-gray-600">&gt;</span>
              <span>{entry.input}</span>
            </div>
            <pre className="mt-1 text-white whitespace-pre-wrap pl-4 border-l-2 border-emerald-500/30">
              {entry.response}
            </pre>
          </div>
        ))}

        {sendUssd.isPending &&
          history[history.length - 1]?.response === "..." && (
            <div className="text-emerald-400 animate-pulse">Processing...</div>
          )}
      </div>

      <div className="px-4 py-2 bg-[#0a0a0a] border-t border-white/10">
        <div className="flex gap-1.5 mb-2 flex-wrap">
          {quickCodes.map((code) => (
            <button
              key={code}
              onClick={() => handleSend(code)}
              className="px-2 py-0.5 text-xs font-mono rounded bg-white/5 text-emerald-400 border border-white/10 hover:bg-white/10 hover:border-emerald-500/30 transition-colors"
            >
              {code}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter USSD code or option..."
            className="flex-1 bg-black border border-white/10 rounded-lg px-3 py-2 text-emerald-400 font-mono text-sm placeholder-gray-700 outline-none focus:border-emerald-500/50 transition-colors"
          />
          <button
            onClick={() => handleSend()}
            disabled={sendUssd.isPending}
            className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-black font-semibold text-sm transition-colors disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        {lastActivity && (
          <div className="flex items-center gap-1 mt-1.5 text-gray-600 text-xs font-mono">
            <Clock className="w-3 h-3" />
            Last activity: {lastActivity.toLocaleTimeString()}
          </div>
        )}
      </div>
    </div>
  );
}
