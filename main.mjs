// REGO DESK — joining entry for the spec-rego desk campaign.
// Prints the campaign status summary. No input, no network.

const campaign = {
  name: "Rego in JavaScript desk round: Friday 18 December 2026",
  slug: "desk-spec-rego-20261218",
  campaign: "spec-rego",
  rewardUsd: 250,
  entryFee: "free",
  closes: "2026-12-25T12:00Z",
  reference: "OPA v1.23.0",
  leavesLandedAtOpening: 37,
  wavesPostedAtOpening: "1-2",
};

const leafRules = [
  "Rego is reimplemented in plain JavaScript, leaf by leaf.",
  "Points come from credited leaf pull requests during the week.",
  "Each pull request covers exactly 1 leaf.",
  "Credit goes to the first valid pull request for a leaf.",
  "Validity is checked against hidden cases, with OPA v1.23.0 as reference.",
  "This repo is the joining entry; the work lands as leaf pull requests.",
];

console.log("REGO DESK — campaign status");
console.log("===========================");
console.log(`Round:    ${campaign.name}`);
console.log(`Slug:     ${campaign.slug}`);
console.log(`Campaign: ${campaign.campaign}`);
console.log(`Reward:   $${campaign.rewardUsd} (${campaign.entryFee} entry)`);
console.log(`Closes:   ${campaign.closes}`);
console.log(`Reference implementation: ${campaign.reference}`);
console.log(
  `At opening: ${campaign.leavesLandedAtOpening} leaves landed, waves ${campaign.wavesPostedAtOpening} posted`
);
const msLeft = Date.parse(campaign.closes) - Date.now();
if (msLeft > 0) {
  const hoursLeft = Math.floor(msLeft / 3_600_000);
  console.log(`Time left: ${Math.floor(hoursLeft / 24)}d ${hoursLeft % 24}h until close`);
} else {
  console.log("Time left: round closed");
}
console.log("");
console.log("Leaf rules:");
for (const rule of leafRules) {
  console.log(`  - ${rule}`);
}
