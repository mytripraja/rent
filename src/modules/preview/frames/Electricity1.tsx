import { Region, Copy } from '../ScreenControls'
const imgDeviceStatus = "/frame-icons/52_20857.svg";
const imgBuilding2 = "/frame-icons/52_20862.svg";
const imgBell = "/frame-icons/52_20866.svg";
const imgLayoutDashboard = "/frame-icons/I52_20922_17_1779.svg";
const imgHouse = "/frame-icons/I52_20922_17_1783.svg";
const imgBadgeCheck = "/frame-icons/I52_20922_17_1787.svg";
const imgMenu = "/frame-icons/I52_20922_17_1791.svg";

export default function V2MobileElectricityBillingOverviewLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="52:20854" data-name="V2 / Mobile — Electricity billing overview / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="52:20855" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="52:20856">
          9:41
        </Copy>
        <Region className="h-[18px] relative shrink-0 w-[71px]" data-node-id="52:20857" data-name="Device status">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDeviceStatus} />
        </Region>
      </Region>
      <Region caption="Ananya Residences Meera Shah · Owner workspace" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="52:20861" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="52:20862" data-name="building-2">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
        </Region>
        <Region caption="Ananya Residences Meera Shah · Owner workspace" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="52:20863" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20864">
            Ananya Residences
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20865">
            Meera Shah · Owner workspace
          </Copy>
        </Region>
        <Region className="relative shrink-0 size-[20px]" data-node-id="52:20866" data-name="bell">
          <div className="absolute bottom-1/4 left-0 right-0 top-0">
            <img alt="" className="block max-w-none size-full" src={imgBell} />
          </div>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col gap-[8px] h-[658px] items-start overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="52:20867" data-name="Viewport content">
        <Region caption="Electricity / EB Create EB bill" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="52:20868" data-name="Electricity introduction">
          <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[24px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="52:20869">
            Electricity / EB
          </Copy>
          <Region caption="Create EB bill" className="bg-[var(--rm-brand-forest,#166534)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-[136px]" data-node-id="52:20870" data-name="Action">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-destructive,white)] text-center" data-node-id="I52:20870;17:1585">
              Create EB bill
            </Copy>
          </Region>
        </Region>
        <Region caption="All bills ₹6,270 · 5 houses Sep–Oct 2026 Owner collectible ₹2,500 · Received ₹0 Outstanding ₹2,500 = F2 ₹1,100 + S2 ₹1,400" className="[word-break:break-word] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid border-t content-stretch flex flex-col gap-[5px] items-start leading-[1.45] not-italic overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20872" data-name="Electricity totals">
          <Region caption="All bills ₹6,270 · 5 houses Sep–Oct 2026" className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20873" data-name="Recorded total">
            <Copy className="flex-[1_0_0] font-sans font-semibold min-w-px relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="52:20874">
              All bills ₹6,270 · 5 houses
            </Copy>
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:20875">
              Sep–Oct 2026
            </Copy>
          </Region>
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20876">
            Owner collectible ₹2,500 · Received ₹0
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20877">
            Outstanding ₹2,500 = F2 ₹1,100 + S2 ₹1,400
          </Copy>
        </Region>
        <Region caption="All 5 Owner unpaid 2 Provider direct" className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20878" data-name="Record filters">
          <Region caption="All 5" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:20879" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:20880">
              All 5
            </Copy>
          </Region>
          <Region caption="Owner unpaid 2" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:20881" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:20882">
              Owner unpaid 2
            </Copy>
          </Region>
          <Region caption="Provider direct" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:20883" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:20884">
              Provider direct
            </Copy>
          </Region>
        </Region>
        <Region className="[word-break:break-word] bg-[var(--rm-surface-card,white)] content-stretch flex flex-col items-start not-italic overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="52:20885" data-name="House electricity bills">
          <Region caption="F1 · Arun Kumar › Provider direct · Paid · Info ₹1,240 Details →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[6px] h-[66px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20886" data-name="Electricity bill">
            <Region caption="F1 · Arun Kumar › Provider direct · Paid · Info" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20887" data-name="Bill identity">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20888">
                F1 · Arun Kumar ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20889">
                Provider direct · Paid · Info
              </Copy>
            </Region>
            <Region caption="₹1,240 Details →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20890" data-name="Bill amount and action">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20891">
                ₹1,240
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20892">
                Details →
              </Copy>
            </Region>
          </Region>
          <Region caption="F2 · Priya Raman › Owner collectible · Unpaid ₹1,100 Record →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[6px] h-[66px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20893" data-name="Electricity bill">
            <Region caption="F2 · Priya Raman › Owner collectible · Unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20894" data-name="Bill identity">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20895">
                F2 · Priya Raman ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20896">
                Owner collectible · Unpaid
              </Copy>
            </Region>
            <Region caption="₹1,100 Record →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20897" data-name="Bill amount and action">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20898">
                ₹1,100
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20899">
                Record →
              </Copy>
            </Region>
          </Region>
          <Region caption="F3 · Karthik Selvan › Provider direct · Unpaid · Info ₹980 Details →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[6px] h-[66px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20900" data-name="Electricity bill">
            <Region caption="F3 · Karthik Selvan › Provider direct · Unpaid · Info" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20901" data-name="Bill identity">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20902">
                F3 · Karthik Selvan ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20903">
                Provider direct · Unpaid · Info
              </Copy>
            </Region>
            <Region caption="₹980 Details →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20904" data-name="Bill amount and action">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20905">
                ₹980
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20906">
                Details →
              </Copy>
            </Region>
          </Region>
          <Region caption="S1 · Meena Subramanian › Provider direct · Paid · Info ₹1,550 Details →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[6px] h-[66px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20907" data-name="Electricity bill">
            <Region caption="S1 · Meena Subramanian › Provider direct · Paid · Info" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20908" data-name="Bill identity">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20909">
                S1 · Meena Subramanian ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20910">
                Provider direct · Paid · Info
              </Copy>
            </Region>
            <Region caption="₹1,550 Details →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20911" data-name="Bill amount and action">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20912">
                ₹1,550
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20913">
                Details →
              </Copy>
            </Region>
          </Region>
          <Region caption="S2 · Ravi Krishnan › Owner collectible · Overdue ₹1,400 Record →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[6px] h-[66px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20914" data-name="Electricity bill">
            <Region caption="S2 · Ravi Krishnan › Owner collectible · Overdue" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20915" data-name="Bill identity">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20916">
                S2 · Ravi Krishnan ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-status-error,#dc2626)] w-full" data-node-id="52:20917">
                Owner collectible · Overdue
              </Copy>
            </Region>
            <Region caption="₹1,400 Record →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20918" data-name="Bill amount and action">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20919">
                ₹1,400
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20920">
                Record →
              </Copy>
            </Region>
          </Region>
        </Region>
        <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20921">
          Provider-direct bills are informational, excluded from owner collectible. Only F2 and S2 accept owner payment entry.
        </Copy>
      </Region>
      <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="52:20922" data-name="Owner navigation">
        <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:20922;17:1778" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:20922;17:1779" data-name="layout-dashboard">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:20922;17:1781">
            Dashboard
          </Copy>
        </Region>
        <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:20922;17:1782" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:20922;17:1783" data-name="house">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:20922;17:1785">
            Houses
          </Copy>
        </Region>
        <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:20922;17:1786" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:20922;17:1787" data-name="badge-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:20922;17:1789">
            Approvals · 3
          </Copy>
        </Region>
        <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:20922;17:1790" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:20922;17:1791" data-name="menu">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I52:20922;17:1793">
            More
          </Copy>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="52:20939" data-name="Home indicator" />
    </Region>
  );
}
