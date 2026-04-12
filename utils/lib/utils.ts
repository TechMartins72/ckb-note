import { ccc } from "@ckb-ccc/connector-react";

// src/utils/noteStorage.ts
export function hexToUtf8(hexString: string): string {
  const decoder = new TextDecoder("utf-8");
  const uint8Array = new Uint8Array(
    hexString.match(/[\da-f]{2}/gi)!.map((h) => parseInt(h, 16)),
  );
  return decoder.decode(uint8Array);
}

export function utf8ToHex(utf8String: string): string {
  const encoder = new TextEncoder();
  const uint8Array = encoder.encode(utf8String);
  return (
    "0x" +
    Array.prototype.map
      .call(uint8Array, (byte: number) => {
        return ("0" + (byte & 0xff).toString(16)).slice(-2);
      })
      .join("")
  );
}

export const buildStorageCellDataTransaction = async (
  signer: ccc.Signer,
  message: string,
) => {
  const messageHex = utf8ToHex(message);
  const signerAddress = await signer
    .getAddressObjs()
    .then((addresses) => addresses[0]);
  console.log({ signerAddress });

  const tx = ccc.Transaction.from({
    outputs: [{ lock: signerAddress.script }],
    outputsData: [messageHex],
  });

  await tx.completeInputsByCapacity(signer);
  await tx.completeFeeBy(signer);
  const txHash = await signer.sendTransaction(tx);
  alert(`Transaction sent with hash: ${txHash}`);
};
