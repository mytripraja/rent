import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/41_14367.svg";
const imgIosWifiSignal = "/frame-icons/41_14370.svg";
const imgIosBatteryFull = "/frame-icons/41_14373.svg";
const imgBuilding2 = "/frame-icons/41_14376.svg";
const imgBell = "/frame-icons/41_14379.svg";
const imgSearch = "/frame-icons/I41_13460_17_1635.svg";
const imgSlidersHorizontal = "/frame-icons/41_14382.svg";
const imgLayoutDashboard = "/frame-icons/I41_13521_17_1779.svg";
const imgHouse = "/frame-icons/I41_13521_17_1783.svg";
const imgBadgeCheck = "/frame-icons/I41_13521_17_1787.svg";
const imgMenu = "/frame-icons/I41_13521_17_1791.svg";

export default function V2MobileHousesOverviewLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="41:13440" data-name="V2 / Mobile — Houses overview / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="41:13441" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:13442">
          9:41
        </Copy>
        <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="41:13443" data-name="Device status">
          <Region className="relative shrink-0 size-[18px]" data-node-id="41:14367" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </Region>
          <Region className="relative shrink-0 size-[18px]" data-node-id="41:14370" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </Region>
          <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="41:14373" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </Region>
        </Region>
      </Region>
      <Region caption="Ananya Residences Meera Shah · Owner workspace" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="41:13447" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="41:14376" data-name="building-2">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
        </Region>
        <Region caption="Ananya Residences Meera Shah · Owner workspace" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13449" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13450">
            Ananya Residences
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13451">
            Meera Shah · Owner workspace
          </Copy>
        </Region>
        <Region className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[44px]" data-node-id="41:13452" data-name="Notifications">
          <Region className="relative shrink-0 size-[20px]" data-node-id="41:14379" data-name="bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
          </Region>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col h-[658px] items-start overflow-clip pb-[10px] pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="41:13454" data-name="Viewport content">
        <Region className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13455" data-name="House directory">
          <Region caption="Houses + Add house" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="41:13456" data-name="Directory heading">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[24px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13457">
              Houses
            </Copy>
            <Region caption="+ Add house" className="bg-[var(--rm-brand-forest,#166534)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-[118px]" data-node-id="41:13458" data-name="Action">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-destructive,white)] text-center" data-node-id="I41:13458;17:1585">
                + Add house
              </Copy>
            </Region>
          </Region>
          <Region caption="Search unit or tenant" className="content-stretch flex flex-col gap-[7px] h-[48px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13460" data-name="Find a house">
            <Region field="Find a house" caption="Search unit or tenant" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="I41:13460;17:1633" data-name="Input">
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="I41:13460;17:1634">
                Search unit or tenant
              </Copy>
              <Region className="relative shrink-0 size-[18px]" data-node-id="I41:13460;17:1635" data-name="search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
              </Region>
            </Region>
          </Region>
          <Region caption="All 6 Occupied 5 Vacant 1" className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13466" data-name="Occupancy and status filters">
            <Region caption="All 6" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex h-[36px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="41:13467" data-name="Occupancy filter">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13468">
                All 6
              </Copy>
            </Region>
            <Region caption="Occupied 5" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[36px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="41:13469" data-name="Occupancy filter">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13470">
                Occupied 5
              </Copy>
            </Region>
            <Region caption="Vacant 1" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[36px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="41:13471" data-name="Occupancy filter">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13472">
                Vacant 1
              </Copy>
            </Region>
            <Region className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[36px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[44px]" data-node-id="41:13473" data-name="Payment status filter">
              <Region className="relative shrink-0 size-[18px]" data-node-id="41:14382" data-name="sliders-horizontal">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSlidersHorizontal} />
              </Region>
            </Region>
          </Region>
          <Region caption="OCT 2026 · RENT / MONTH OUTSTANDING" className="[word-break:break-word] content-stretch flex font-sans font-normal items-start justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full whitespace-nowrap" data-node-id="41:13475" data-name="Ledger context">
            <Copy className="relative shrink-0" data-node-id="41:13476">
              OCT 2026 · RENT / MONTH
            </Copy>
            <Copy className="relative shrink-0" data-node-id="41:13477">
              OUTSTANDING
            </Copy>
          </Region>
          <Region className="[word-break:break-word] bg-[var(--rm-surface-card,white)] content-stretch flex flex-col items-start not-italic overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="41:13478" data-name="House records">
            <Region caption="F1 · Arun Kumar Occupied · ₹8,500 / month Paid / Approved ₹0" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[78px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13479" data-name="House record">
              <Region caption="F1 · Arun Kumar Occupied · ₹8,500 / month Paid / Approved" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13479;17:1677" data-name="Record information">
                <Copy className="font-sans font-semibold leading-[1.45] min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13479;17:1678">
                  F1 · Arun Kumar
                </Copy>
                <div className="font-sans font-normal leading-[0] min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13479;17:1679">
                  <Copy className="leading-[1.35] mb-0">Occupied · ₹8,500 / month</Copy>
                  <Copy className="leading-[1.35] text-[color:var(--rm-brand-forest,#166534)]">Paid / Approved</Copy>
                </div>
              </Region>
              <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13479;17:1682">
                ₹0
              </Copy>
            </Region>
            <Region caption="F2 · Priya Raman Occupied · ₹9,000 / month Pending Approval ₹9,000" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[78px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13486" data-name="House record">
              <Region caption="F2 · Priya Raman Occupied · ₹9,000 / month Pending Approval" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13486;17:1677" data-name="Record information">
                <Copy className="font-sans font-semibold leading-[1.45] min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13486;17:1678">
                  F2 · Priya Raman
                </Copy>
                <div className="font-sans font-normal leading-[0] min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13486;17:1679">
                  <Copy className="leading-[1.35] mb-0">Occupied · ₹9,000 / month</Copy>
                  <Copy className="leading-[1.35] text-[color:var(--rm-text-warning,#92400e)]">Pending Approval</Copy>
                </div>
              </Region>
              <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13486;17:1682">
                ₹9,000
              </Copy>
            </Region>
            <Region caption="F3 · Karthik Selvan Occupied · ₹8,000 / month Pending Approval ₹8,000" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[78px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13493" data-name="House record">
              <Region caption="F3 · Karthik Selvan Occupied · ₹8,000 / month Pending Approval" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13493;17:1677" data-name="Record information">
                <Copy className="font-sans font-semibold leading-[1.45] min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13493;17:1678">
                  F3 · Karthik Selvan
                </Copy>
                <div className="font-sans font-normal leading-[0] min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13493;17:1679">
                  <Copy className="leading-[1.35] mb-0">Occupied · ₹8,000 / month</Copy>
                  <Copy className="leading-[1.35] text-[color:var(--rm-text-warning,#92400e)]">Pending Approval</Copy>
                </div>
              </Region>
              <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13493;17:1682">
                ₹8,000
              </Copy>
            </Region>
            <Region caption="S1 · Meena Subramanian Occupied · ₹10,000 / month Pending Approval ₹10,000" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[78px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13500" data-name="House record">
              <Region caption="S1 · Meena Subramanian Occupied · ₹10,000 / month Pending Approval" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13500;17:1677" data-name="Record information">
                <Copy className="font-sans font-semibold leading-[1.45] min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13500;17:1678">
                  S1 · Meena Subramanian
                </Copy>
                <div className="font-sans font-normal leading-[0] min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13500;17:1679">
                  <Copy className="leading-[1.35] mb-0">Occupied · ₹10,000 / month</Copy>
                  <Copy className="leading-[1.35] text-[color:var(--rm-text-warning,#92400e)]">Pending Approval</Copy>
                </div>
              </Region>
              <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13500;17:1682">
                ₹10,000
              </Copy>
            </Region>
            <Region caption="S2 · Ravi Krishnan Occupied · ₹9,500 / month Overdue ₹9,500" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[78px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13507" data-name="House record">
              <Region caption="S2 · Ravi Krishnan Occupied · ₹9,500 / month Overdue" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13507;17:1677" data-name="Record information">
                <Copy className="font-sans font-semibold leading-[1.45] min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13507;17:1678">
                  S2 · Ravi Krishnan
                </Copy>
                <div className="font-sans font-normal leading-[0] min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13507;17:1679">
                  <Copy className="leading-[1.35] mb-0">Occupied · ₹9,500 / month</Copy>
                  <Copy className="leading-[1.35] text-[color:var(--rm-status-error,#dc2626)]">Overdue</Copy>
                </div>
              </Region>
              <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13507;17:1682">
                ₹9,500
              </Copy>
            </Region>
            <Region caption="S3 · Vacant Vacant · advertised ₹8,500 Available to let —" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] h-[78px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="41:13514" data-name="House record">
              <Region caption="S3 · Vacant Vacant · advertised ₹8,500 Available to let" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="I41:13514;17:1677" data-name="Record information">
                <Copy className="font-sans font-semibold leading-[1.45] min-w-full relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="I41:13514;17:1678">
                  S3 · Vacant
                </Copy>
                <div className="font-sans font-normal leading-[0] min-w-full relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="I41:13514;17:1679">
                  <Copy className="leading-[1.35] mb-0">Vacant · advertised ₹8,500</Copy>
                  <Copy className="leading-[1.35] text-[color:var(--rm-brand-forest,#166534)]">Available to let</Copy>
                </div>
              </Region>
              <Copy className="font-sans font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="I41:13514;17:1682">
                —
              </Copy>
            </Region>
          </Region>
        </Region>
      </Region>
      <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="41:13521" data-name="Owner navigation">
        <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13521;17:1778" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13521;17:1779" data-name="layout-dashboard">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13521;17:1781">
            Dashboard
          </Copy>
        </Region>
        <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13521;17:1782" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13521;17:1783" data-name="house">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I41:13521;17:1785">
            Houses
          </Copy>
        </Region>
        <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13521;17:1786" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13521;17:1787" data-name="badge-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13521;17:1789">
            Approvals · 3
          </Copy>
        </Region>
        <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13521;17:1790" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13521;17:1791" data-name="menu">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13521;17:1793">
            More
          </Copy>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="41:13538" data-name="Home indicator" />
    </Region>
  );
}
