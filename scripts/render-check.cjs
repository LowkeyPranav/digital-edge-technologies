const { JSDOM } = require("jsdom");
const http = require("http");

http.get("http://127.0.0.1:3001/", (res) => {
  let data = "";
  res.on("data", (c) => (data += c));
  res.on("end", () => {
    const dom = new JSDOM(data, { url: "http://localhost:3001/" });
    const text = dom.window.document.body.textContent || "";
    const checks = [
      "Track | Trace | Protect",
      "End-to-End Technology Solutions for",
      "Governments & Enterprises.",
      "Consultancy Services",
      "Networking Solutions",
      "Security Printing & Managed Print Services",
      "Security as a Service",
      "Network Security & Surveillance",
      "Data as a Service",
      "Risk, Compliance & AMC",
      "Technology Solutions. Built Around Your Needs.",
      "Technology That Supports Critical Industries.",
      "Government",
      "Large Enterprises",
      "Results That Speak for Themselves.",
      "A Structured Approach to Security and Efficiency.",
      "Assess",
      "Optimize",
      "Manage 95%+ uptime",
      "Experience. Integrity. Independence.",
      "SMYLE",
      "Simply Make Your Life Easy.",
      "Let's Build Secure Infrastructure Together.",
      "Bangalore, Karnataka, India",
      "+91 9742270585",
      "+91 8971768796",
      "sairam@digitaledgeindia.com",
      "28+",
      "₹1,000 Cr",
      "Vendor-Neutral",
      "NDA-Backed",
      "Contact Us",
      "Explore Solutions",
      "Our Track Record",
      "Scroll to explore",
    ];
    let fail = 0;
    for (const c of checks) {
      const ok = text.includes(c);
      if (!ok) fail++;
      console.log((ok ? "OK   " : "MISS ") + JSON.stringify(c));
    }
    console.log(fail === 0 ? "ALL CHECKS PASSED" : `${fail} MISSING`);
    process.exit(fail === 0 ? 0 : 1);
  });
}).on("error", (e) => {
  console.error("REQUEST ERROR", e.message);
  process.exit(2);
});