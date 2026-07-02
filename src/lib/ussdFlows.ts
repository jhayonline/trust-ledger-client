import type { UssdRequest, UssdResponse } from "../api/types";

const handlers: Record<string, (req: UssdRequest) => UssdResponse> = {
  main: (req) => {
    if (req.input === "" || req.input === "0") {
      return {
        response:
          "MOOLRE SUSU\n1. Join Group\n2. Check Balance\n3. Contribute\n4. My Trust Score\n0. Back",
        menuState: "main",
        isTerminal: false,
      };
    }
    if (req.input === "1")
      return handlers.join_group({
        ...req,
        menuState: "join_group",
        input: "",
      });
    if (req.input === "2") return handlers.check_balance(req);
    if (req.input === "3") return handlers.contribute_amount(req);
    if (req.input === "4") return handlers.trust_score(req);
    return {
      response: "Invalid option.\n\n0. Back",
      menuState: "main",
      isTerminal: false,
    };
  },

  join_group: (req) => {
    if (req.menuState === "join_group" && req.input !== "") {
      const code = req.input.trim();
      const validCodes = ["MKL", "AOS", "CTD"];
      if (validCodes.includes(code.toUpperCase())) {
        return {
          response: `You have joined group ${code.toUpperCase()}!\n\n0. Back to Main`,
          menuState: "main",
          isTerminal: false,
        };
      }
      return {
        response: `Group "${code}" not found.\n\n0. Back to Main`,
        menuState: "main",
        isTerminal: false,
      };
    }
    if (req.input === "0") return handlers.main({ ...req, input: "" });
    return {
      response: "JOIN GROUP\nEnter group code:\n(MKL, AOS, CTD)\n\n0. Back",
      menuState: "join_group",
      isTerminal: false,
    };
  },

  check_balance: (req) => {
    if (req.input === "0") return handlers.main({ ...req, input: "" });
    return {
      response:
        "YOUR BALANCE\nSavings: GHS 2,600.00\nPending: GHS 0.00\nTotal: GHS 2,600.00\n\n0. Back to Main",
      menuState: "main",
      isTerminal: false,
    };
  },

  contribute_amount: (req) => {
    if (req.input === "0") return handlers.main({ ...req, input: "" });
    const amount = parseFloat(req.input);
    if (isNaN(amount) || amount <= 0) {
      return {
        response: "Invalid amount.\n\nEnter amount in GHS:\n\n0. Back",
        menuState: "contribute_amount",
        isTerminal: false,
      };
    }
    return {
      response: `Confirm contribution of GHS ${amount.toFixed(2)}?\n\n1. Confirm\n0. Cancel`,
      menuState: "contribute_confirm",
      isTerminal: false,
    };
  },

  contribute_confirm: (req) => {
    if (req.input === "1") {
      return {
        response:
          "Contribution successful!\nGHS amount has been added\nto your savings.\n\n0. Back to Main",
        menuState: "main",
        isTerminal: false,
      };
    }
    return {
      response: "Contribution cancelled.\n\n0. Back to Main",
      menuState: "main",
      isTerminal: false,
    };
  },

  trust_score: (req) => {
    if (req.input === "0") return handlers.main({ ...req, input: "" });
    return {
      response:
        "YOUR TRUST SCORE\n\nScore: 85%\nRating: GOOD\n\nMake contributions on time\nto improve your score!\n\n0. Back to Main",
      menuState: "main",
      isTerminal: false,
    };
  },
};

export function handleUssdRequest(req: UssdRequest): UssdResponse {
  const rawInput = req.input.trim();

  // Handle USSD code patterns like *713# or *713*1#
  if (rawInput.includes("*") || rawInput.includes("#")) {
    const cleaned = rawInput.replace(/#/g, "");
    const parts = cleaned.split("*").filter((p) => p !== "");

    if (parts[0] === "713") {
      if (parts.length === 1) {
        return handlers.main({ ...req, input: "" });
      }
      const option = parts[1];
      if (option === "1")
        return handlers.join_group({
          ...req,
          input: "",
          menuState: "join_group",
        });
      if (option === "2")
        return handlers.check_balance({ ...req, input: "", menuState: "main" });
      if (option === "3")
        return handlers.contribute_amount({
          ...req,
          input: "",
          menuState: "contribute_amount",
        });
      if (option === "4")
        return handlers.trust_score({ ...req, input: "", menuState: "main" });
    }

    return {
      response: "Invalid USSD code.\n\nDial *713# to start",
      menuState: "main",
      isTerminal: true,
    };
  }

  // Route based on current menu state for numeric input
  const state = req.menuState || "main";
  const handler = handlers[state];
  if (handler) return handler(req);

  return handlers.main(req);
}
