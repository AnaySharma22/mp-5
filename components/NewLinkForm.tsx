"use client";

import createLink from "@/lib/createLink";
import { Button, TextField } from "@mui/material";
import { useState } from "react";

export default function NewLinkForm() {
  const [alias, setAlias] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  return (
    <form
      className="w-full max-w-lg rounded-xl p-6 bg-red-600 shadow-lg shadow-red-900"
      onSubmit={(e) => {
        e.preventDefault();
        setError("");
        setResult(null);
        setCopied(false);
        createLink(alias, url)
          .then((link) => {
            if (!link) {
              setError("Something went wrong. Please try again.");
              return;
            }
            if ("error" in link) {
              setError(link.error);
              return;
            }
            setResult(`${window.location.origin}/${link.alias}`);
            setAlias("");
            setUrl("");
          })
          .catch((err) => console.error(err));
      }}
    >
      <h3 className="text-white text-2xl font-bold mb-1">Shorten a URL</h3>
      <p className="text-red-200 text-sm mb-4">Enter a long URL to create a shorter, shareable link</p>

      <label className="text-white text-sm font-semibold mb-1 block">URL</label>
      <TextField
        variant="outlined"
        size="small"
        sx={{
          backgroundColor: "white",
          borderRadius: "4px",
          width: "100%",
          marginBottom: "1rem",
          input: { color: "black" },
        }}
        placeholder="https://example.com/very/long/url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <label className="text-white text-sm font-semibold mb-1 block">Custom Alias</label>
      <div className="flex items-center gap-1 mb-1">
        <span className="text-red-200 text-sm whitespace-nowrap">
          {typeof window !== "undefined" ? window.location.host : "your-app.com"}/
        </span>
        <TextField
          variant="outlined"
          size="small"
          sx={{
            backgroundColor: "white",
            borderRadius: "4px",
            flex: 1,
            input: { color: "black" },
          }}
          placeholder="enter-custom-alias"
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
        />
      </div>

      {error && (
        <p className="text-yellow-300 text-sm font-semibold mb-2">{error}</p>
      )}

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
          backgroundColor: "#111",
          color: "white",
          fontWeight: "bold",
          "&:hover": { backgroundColor: "#333" },
        }}
      >
        Shorten
      </Button>

      {result && (
        <div className="mt-4 bg-black rounded-lg p-3 flex flex-col gap-2">
          <p className="text-white-400 text-sm font-mono break-all">{result}</p>
          <Button
            variant="outlined"
            size="small"
            onClick={() => {
              navigator.clipboard.writeText(result);
              setCopied(true);
              setTimeout(() => setCopied(false), 2500);
            }}
            sx={{
              color: copied ? "#4ade80" : "white",
              borderColor: copied ? "#4ade80" : "white",
              "&:hover": { borderColor: "#f87171", color: "#f87171" },
            }}
          >
            {copied ? "Copied!" : "Copy"}
          </Button>
        </div>
      )}
    </form>
  );
}