"use client";

import { FaWallet } from "react-icons/fa";
import ConnectWallet from "@/components/ConnectWallet";
import React, { useState } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { IoIosSend } from "react-icons/io";
import Message from "@/components/Message";

export type Mode = "encrypt" | "decrypt";

export default function Home() {
  const [show, setShow] = React.useState(false);
  const [noteText, setNoteText] = React.useState("");
  const [hashText, setHashText] = React.useState("");
  const [txHash, setTxHash] = React.useState("");
  const [notes, setNotes] = React.useState<
    { message: string; txHash: string }[]
  >([]);
  const [loading, setLoading] = React.useState(false);
  const [mode, setMode] = useState<Mode>("encrypt");
  const signer = ccc.useSigner();

  return (
    <div className="relative w-full h-screen flex flex-col items-center text-center">
      <Message show={show} setShow={setShow} />
      <header className="w-screen border-b border-gray-700">
        <div className="w-full max-w-6xl flex items-center justify-between mx-auto py-6">
          <h1>📝 OnChain Note Storage</h1>
          <ConnectWallet />
        </div>
      </header>
      <div className="w-full max-w-6xl mx-auto p-4 my-16">
        {signer ? (
          <div className="w-full h-full flex flex-col gap-16 justify-center items-center">
            <div className="w-full h-full flex items-center flex-col gap-4">
              <h2 className="text-2xl mb-4">Store a Note On-Chain</h2>
              <textarea
                rows={4}
                style={{ width: "100%" }}
                placeholder="Type your message..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="outline-none w-full max-w-4xl bg-transparent border-2 border-gray-700 rounded-md p-4 text-left"
              />
              <button disabled={loading} className="button">
                {loading ? (
                  "Storing..."
                ) : (
                  <div className="flex gap-2 justify-center items-center">
                    <p>Store Message</p>
                    <IoIosSend className="text-lg" />
                  </div>
                )}
              </button>
              {txHash && (
                <p>
                  ✅ Stored! Tx:{" "}
                  <a
                    href={`https://testnet.explorer.nervos.org/transaction/${txHash}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {txHash.slice(0, 20)}...
                  </a>
                </p>
              )}
            </div>
            <div>
              <h2 className="text-2xl mb-4">Stored Notes</h2>
              <div className="max-w-6xl border-gray-50 grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    onClick={() => setShow(true)}
                    key={i}
                    className="w-full p-4 text-left bg-gray-900/50 hover:bg-gray-900/90 rounded-md transition cursor-pointer"
                  >
                    <p className="text-sm text-gray-400">Tx: 0x123...abc</p>
                    <p>This is a stored note message.</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col gap-4 justify-center items-center">
            <div className="w-16 h-16 mb-2 rounded-full bg-gradient-to-br from-purple-900 via-purple-700 to-purple-500 flex items-center justify-center text-white">
              <span aria-hidden="true">
                <FaWallet className="text-3xl" />
              </span>
            </div>
            <h2 className="text-2xl">
              Please connect your wallet to store notes on-chain.
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}
