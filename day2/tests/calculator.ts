import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Calculator } from "../target/types/calculator";
import { assert } from "chai";

describe("calculator", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.calculator as Program<Calculator>;

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.methods
      .initialize(new anchor.BN(777), new anchor.BN(888), "hello")
      .rpc({ commitment: "confirmed" });
    console.log("Your transaction signature", tx);

    const txDetails = await program.provider.connection.getTransaction(tx, {
      maxSupportedTransactionVersion: 0,
      commitment: "confirmed",
    });

    // Add null check
    if (txDetails && txDetails.meta) {
      for (const log of txDetails.meta.logMessages) {
        console.log(log);
      }
    } else {
      console.log("Transaction details not available yet");
    }
  });

  it("Can add!", async () => {
    // Add your test here.
    const a = new anchor.BN(777);
    const b = new anchor.BN(888);
    const tx = await program.methods.add(a, b).rpc({ commitment: "confirmed" });
    console.log("Your transaction signature", tx);

    const txDetails = await program.provider.connection.getTransaction(tx, {
      maxSupportedTransactionVersion: 0,
      commitment: "confirmed",
    });

    // Add null check
    if (txDetails && txDetails.meta) {
      for (const log of txDetails.meta.logMessages) {
        if (log.includes("Program data:")) {
          console.log(log);
          // Extract the base64 data after "Program data: "
          const base64Data = log.split("Program data: ")[1];
          const eventData = program.coder.events.decode(base64Data);
          if (eventData) {
            assert(eventData.name === "calculationResult");
            assert(eventData.data.result.eq(a.add(b)));
            console.log("Decoded event:", {
              operation: eventData.data.operation,
              operandA: eventData.data.operandA.toString(),
              operandB: eventData.data.operandB.toString(),
              result: eventData.data.result.toString(),
            });
          }
        }
      }
    } else {
      console.log("Transaction details not available yet");
    }
  });

  it("Should raise overflow error", async () => {
    const a = new anchor.BN(888);
    const b = new anchor.BN("18446744073709551610");
    try {
      await program.methods.add(a, b).rpc({ commitment: "confirmed" });
    } catch (error) {
      assert(error instanceof anchor.AnchorError);
      assert(error.error.errorCode.code === "Overflow");
      assert(error.error.errorMessage === "Result overflow occurred");
    }
  });

  it("Can sub!", async () => {
    // Add your test here.
    const a = new anchor.BN(888);
    const b = new anchor.BN(777);
    const tx = await program.methods.sub(a, b).rpc({ commitment: "confirmed" });
    console.log("Your transaction signature", tx);

    const txDetails = await program.provider.connection.getTransaction(tx, {
      maxSupportedTransactionVersion: 0,
      commitment: "confirmed",
    });

    // Add null check
    if (txDetails && txDetails.meta) {
      for (const log of txDetails.meta.logMessages) {
        if (log.includes("Program data:")) {
          console.log(log);
          // Extract the base64 data after "Program data: "
          const base64Data = log.split("Program data: ")[1];
          const eventData = program.coder.events.decode(base64Data);
          if (eventData) {
            assert(eventData.name === "calculationResult");
            assert(eventData.data.result.eq(a.sub(b)));
            console.log("Decoded event:", {
              operation: eventData.data.operation,
              operandA: eventData.data.operandA.toString(),
              operandB: eventData.data.operandB.toString(),
              result: eventData.data.result.toString(),
            });
          }
        }
      }
    } else {
      console.log("Transaction details not available yet");
    }
  });

  it("Should raise invalid order error", async () => {
    const a = new anchor.BN(888);
    const b = new anchor.BN("18446744073709551610");
    try {
      await program.methods.sub(a, b).rpc({ commitment: "confirmed" });
    } catch (error) {
      assert(error instanceof anchor.AnchorError);
      assert(error.error.errorCode.code === "InvalidOrderForSubtraction");
      assert(error.error.errorMessage === "Invalid order for subtraction");
    }
  });

  it("Can mul!", async () => {
    // Add your test here.
    const a = new anchor.BN(888);
    const b = new anchor.BN(777);
    const tx = await program.methods.mul(a, b).rpc({ commitment: "confirmed" });
    console.log("Your transaction signature", tx);

    const txDetails = await program.provider.connection.getTransaction(tx, {
      maxSupportedTransactionVersion: 0,
      commitment: "confirmed",
    });

    // Add null check
    if (txDetails && txDetails.meta) {
      for (const log of txDetails.meta.logMessages) {
        if (log.includes("Program data:")) {
          console.log(log);
          // Extract the base64 data after "Program data: "
          const base64Data = log.split("Program data: ")[1];
          const eventData = program.coder.events.decode(base64Data);
          if (eventData) {
            assert(eventData.name === "calculationResult");
            assert(eventData.data.result.eq(a.mul(b)));
            console.log("Decoded event:", {
              operation: eventData.data.operation,
              operandA: eventData.data.operandA.toString(),
              operandB: eventData.data.operandB.toString(),
              result: eventData.data.result.toString(),
            });
          }
        }
      }
    } else {
      console.log("Transaction details not available yet");
    }
  });

  it("Should raise overflow error", async () => {
    const a = new anchor.BN(888);
    const b = new anchor.BN("1844674407370955161");
    try {
      await program.methods.mul(a, b).rpc({ commitment: "confirmed" });
    } catch (error) {
      assert(error instanceof anchor.AnchorError);
      assert(error.error.errorCode.code === "Overflow");
      assert(error.error.errorMessage === "Result overflow occurred");
    }
  });

  it("Can div!", async () => {
    // Add your test here.
    const a = new anchor.BN(888);
    const b = new anchor.BN(111);
    const tx = await program.methods.div(a, b).rpc({ commitment: "confirmed" });
    console.log("Your transaction signature", tx);

    const txDetails = await program.provider.connection.getTransaction(tx, {
      maxSupportedTransactionVersion: 0,
      commitment: "confirmed",
    });

    // Add null check
    if (txDetails && txDetails.meta) {
      for (const log of txDetails.meta.logMessages) {
        if (log.includes("Program data:")) {
          console.log(log);
          // Extract the base64 data after "Program data: "
          const base64Data = log.split("Program data: ")[1];
          const eventData = program.coder.events.decode(base64Data);
          if (eventData) {
            assert(eventData.name === "calculationResult");
            assert(eventData.data.result.eq(a.div(b)));
            console.log("Decoded event:", {
              operation: eventData.data.operation,
              operandA: eventData.data.operandA.toString(),
              operandB: eventData.data.operandB.toString(),
              result: eventData.data.result.toString(),
            });
          }
        }
      }
    } else {
      console.log("Transaction details not available yet");
    }
  });

  it("Should raise division by zero error!", async () => {
    // Add your test here.
    const a = new anchor.BN(888);
    const b = new anchor.BN(0);
    try {
      await program.methods.div(a, b).rpc({ commitment: "confirmed" });
    } catch (error) {
      assert(error instanceof anchor.AnchorError);
      assert(error.error.errorCode.code === "DivisionByZero");
      assert(error.error.errorMessage === "Division by zero is not allowed");
    }
  });

  it("Can sqrt!", async () => {
    // Add your test here.
    const a = new anchor.BN(16);
    const tx = await program.methods.sqrt(a).rpc({ commitment: "confirmed" });
    console.log("Your transaction signature", tx);

    const txDetails = await program.provider.connection.getTransaction(tx, {
      maxSupportedTransactionVersion: 0,
      commitment: "confirmed",
    });

    // Add null check
    if (txDetails && txDetails.meta) {
      for (const log of txDetails.meta.logMessages) {
        if (log.includes("Program data:")) {
          console.log(log);
          // Extract the base64 data after "Program data: "
          const base64Data = log.split("Program data: ")[1];
          const eventData = program.coder.events.decode(base64Data);
          if (eventData) {
            assert(eventData.name === "calculationResult");
            assert(
              eventData.data.result.eq(new anchor.BN(Math.sqrt(a.toNumber())))
            );
            console.log("Decoded event:", {
              operation: eventData.data.operation,
              operandA: eventData.data.operandA.toString(),
              operandB: eventData.data.operandB.toString(),
              result: eventData.data.result.toString(),
            });
          }
        }
      }
    } else {
      console.log("Transaction details not available yet");
    }
  });

  it("Can log10!", async () => {
    // Add your test here.
    const a = new anchor.BN(10);
    const tx = await program.methods.log10(a).rpc({ commitment: "confirmed" });
    console.log("Your transaction signature", tx);

    const txDetails = await program.provider.connection.getTransaction(tx, {
      maxSupportedTransactionVersion: 0,
      commitment: "confirmed",
    });

    // Add null check
    if (txDetails && txDetails.meta) {
      for (const log of txDetails.meta.logMessages) {
        if (log.includes("Program data:")) {
          console.log(log);
          // Extract the base64 data after "Program data: "
          const base64Data = log.split("Program data: ")[1];
          const eventData = program.coder.events.decode(base64Data);
          if (eventData) {
            console.log("Decoded event:", {
              operation: eventData.data.operation,
              operandA: eventData.data.operandA.toString(),
              operandB: eventData.data.operandB.toString(),
              result: eventData.data.result.toString(),
            });
            assert(eventData.name === "calculationResult");
            assert(
              eventData.data.result.eq(new anchor.BN(Math.log10(a.toNumber())))
            );
          }
        }
      }
    } else {
      console.log("Transaction details not available yet");
    }
  });
});
