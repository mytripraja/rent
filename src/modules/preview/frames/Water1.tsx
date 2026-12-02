import { Region, Copy } from '../ScreenControls'
const imgDeviceStatus = "/frame-icons/52_20582.svg";
const imgBuilding2 = "/frame-icons/52_20587.svg";
const imgBell = "/frame-icons/52_20591.svg";
const imgSearch = "/frame-icons/I52_20602_17_1635.svg";
const imgLayoutDashboard = "/frame-icons/I52_20654_17_1779.svg";
const imgHouse = "/frame-icons/I52_20654_17_1783.svg";
const imgBadgeCheck = "/frame-icons/I52_20654_17_1787.svg";
const imgMenu = "/frame-icons/I52_20654_17_1791.svg";

export default function V2MobileWaterBillingOverviewLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="52:20579" data-name="V2 / Mobile — Water billing overview / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="52:20580" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="52:20581">
          9:41
        </Copy>
        <Region className="h-[18px] relative shrink-0 w-[71px]" data-node-id="52:20582" data-name="Device status">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDeviceStatus} />
        </Region>
      </Region>
      <Region caption="Ananya Residences Meera Shah · Owner workspace" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="52:20586" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="52:20587" data-name="building-2">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
        </Region>
        <Region caption="Ananya Residences Meera Shah · Owner workspace" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="52:20588" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20589">
            Ananya Residences
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20590">
            Meera Shah · Owner workspace
          </Copy>
        </Region>
        <Region className="relative shrink-0 size-[20px]" data-node-id="52:20591" data-name="bell">
          <div className="absolute bottom-1/4 left-0 right-0 top-0">
            <img alt="" className="block max-w-none size-full" src={imgBell} />
          </div>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col gap-[8px] h-[658px] items-start overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="52:20592" data-name="Viewport content">
        <Region caption="Water bills Create water bill" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="52:20593" data-name="Water introduction">
          <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[24px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="52:20594">
            Water bills
          </Copy>
          <Region caption="Create water bill" className="bg-[var(--rm-brand-forest,#166534)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-[160px]" data-node-id="52:20595" data-name="Action">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-destructive,white)] text-center" data-node-id="I52:20595;17:1585">
              Create water bill
            </Copy>
          </Region>
        </Region>
        <Region caption="Building billed ₹2,250 October 2026 Recorded ₹0 · Outstanding ₹2,250 · Due 25 Oct 2026" className="[word-break:break-word] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid border-t content-stretch flex flex-col gap-[5px] items-start leading-[1.45] not-italic overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="52:20597" data-name="Water totals">
          <Region caption="Building billed ₹2,250 October 2026" className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20598" data-name="Building total">
            <Copy className="flex-[1_0_0] font-sans font-semibold min-w-px relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="52:20599">
              Building billed ₹2,250
            </Copy>
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:20600">
              October 2026
            </Copy>
          </Region>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20601">
            Recorded ₹0 · Outstanding ₹2,250 · Due 25 Oct 2026
          </Copy>
        </Region>
        <Region caption="Search unit or tenant" className="content-stretch flex flex-col gap-[7px] h-[48px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20602" data-name="Search records">
          <Region field="Search records" caption="Search unit or tenant" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20602;17:1633" data-name="Input">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="I52:20602;17:1634">
              Search unit or tenant
            </Copy>
            <Region className="relative shrink-0 size-[18px]" data-node-id="I52:20602;17:1635" data-name="search">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
            </Region>
          </Region>
        </Region>
        <Region caption="All 5 Unpaid 5 Paid Overdue" className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20608" data-name="Record filters">
          <Region caption="All 5" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:20609" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:20610">
              All 5
            </Copy>
          </Region>
          <Region caption="Unpaid 5" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:20611" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:20612">
              Unpaid 5
            </Copy>
          </Region>
          <Region caption="Paid" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:20613" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:20614">
              Paid
            </Copy>
          </Region>
          <Region caption="Overdue" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:20615" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:20616">
              Overdue
            </Copy>
          </Region>
        </Region>
        <Region className="[word-break:break-word] bg-[var(--rm-surface-card,white)] content-stretch flex flex-col items-start not-italic overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="52:20617" data-name="House allocations">
          <Region caption="F1 · Arun Kumar › ₹450 share · ₹0 paid · Unpaid ₹450 Record →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[8px] h-[62px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20618" data-name="House allocation">
            <Region caption="F1 · Arun Kumar › ₹450 share · ₹0 paid · Unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20619" data-name="Allocation details">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20620">
                F1 · Arun Kumar ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20621">
                ₹450 share · ₹0 paid · Unpaid
              </Copy>
            </Region>
            <Region caption="₹450 Record →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20622" data-name="Outstanding and payment entry">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20623">
                ₹450
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20624">
                Record →
              </Copy>
            </Region>
          </Region>
          <Region caption="F2 · Priya Raman › ₹450 share · ₹0 paid · Unpaid ₹450 Record →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[8px] h-[62px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20625" data-name="House allocation">
            <Region caption="F2 · Priya Raman › ₹450 share · ₹0 paid · Unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20626" data-name="Allocation details">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20627">
                F2 · Priya Raman ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20628">
                ₹450 share · ₹0 paid · Unpaid
              </Copy>
            </Region>
            <Region caption="₹450 Record →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20629" data-name="Outstanding and payment entry">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20630">
                ₹450
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20631">
                Record →
              </Copy>
            </Region>
          </Region>
          <Region caption="F3 · Karthik Selvan › ₹450 share · ₹0 paid · Unpaid ₹450 Record →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[8px] h-[62px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20632" data-name="House allocation">
            <Region caption="F3 · Karthik Selvan › ₹450 share · ₹0 paid · Unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20633" data-name="Allocation details">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20634">
                F3 · Karthik Selvan ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20635">
                ₹450 share · ₹0 paid · Unpaid
              </Copy>
            </Region>
            <Region caption="₹450 Record →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20636" data-name="Outstanding and payment entry">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20637">
                ₹450
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20638">
                Record →
              </Copy>
            </Region>
          </Region>
          <Region caption="S1 · Meena Subramanian › ₹450 share · ₹0 paid · Unpaid ₹450 Record →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[8px] h-[62px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20639" data-name="House allocation">
            <Region caption="S1 · Meena Subramanian › ₹450 share · ₹0 paid · Unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20640" data-name="Allocation details">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20641">
                S1 · Meena Subramanian ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20642">
                ₹450 share · ₹0 paid · Unpaid
              </Copy>
            </Region>
            <Region caption="₹450 Record →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20643" data-name="Outstanding and payment entry">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20644">
                ₹450
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20645">
                Record →
              </Copy>
            </Region>
          </Region>
          <Region caption="S2 · Ravi Krishnan › ₹450 share · ₹0 paid · Unpaid ₹450 Record →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[8px] h-[62px] items-center overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="52:20646" data-name="House allocation">
            <Region caption="S2 · Ravi Krishnan › ₹450 share · ₹0 paid · Unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px overflow-clip relative" data-node-id="52:20647" data-name="Allocation details">
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20648">
                S2 · Ravi Krishnan ›
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20649">
                ₹450 share · ₹0 paid · Unpaid
              </Copy>
            </Region>
            <Region caption="₹450 Record →" className="content-stretch flex flex-col font-sans font-semibold gap-[4px] items-start overflow-clip relative shrink-0 text-right w-[76px]" data-node-id="52:20650" data-name="Outstanding and payment entry">
              <Copy className="leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20651">
                ₹450
              </Copy>
              <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20652">
                Record →
              </Copy>
            </Region>
          </Region>
        </Region>
        <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20653">
          5 shares, not ₹2,250 per house. Allocation method needs rule confirmation. “Record” opens payment entry; no payment is recorded.
        </Copy>
      </Region>
      <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="52:20654" data-name="Owner navigation">
        <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:20654;17:1778" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:20654;17:1779" data-name="layout-dashboard">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:20654;17:1781">
            Dashboard
          </Copy>
        </Region>
        <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:20654;17:1782" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:20654;17:1783" data-name="house">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:20654;17:1785">
            Houses
          </Copy>
        </Region>
        <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:20654;17:1786" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:20654;17:1787" data-name="badge-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:20654;17:1789">
            Approvals · 3
          </Copy>
        </Region>
        <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:20654;17:1790" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:20654;17:1791" data-name="menu">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I52:20654;17:1793">
            More
          </Copy>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="52:20671" data-name="Home indicator" />
    </Region>
  );
}
