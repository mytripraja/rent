import { Region, Copy } from '../ScreenControls'
const imgDeviceStatus = "/frame-icons/52_19583.svg";
const imgBuilding2 = "/frame-icons/52_19588.svg";
const imgBell = "/frame-icons/52_19592.svg";
const imgSearch = "/frame-icons/I52_19599_17_1635.svg";
const imgLayoutDashboard = "/frame-icons/I52_19647_17_1779.svg";
const imgHouse = "/frame-icons/I52_19647_17_1783.svg";
const imgBadgeCheck = "/frame-icons/I52_19647_17_1787.svg";
const imgMenu = "/frame-icons/I52_19647_17_1791.svg";

type PaymentStatusProps = {
  className?: string;
  status?: "Pending Approval";
};

function PaymentStatus({ className, status = "Pending Approval" }: PaymentStatusProps) {
  return (
    <div className={className || "bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px]"} data-node-id="17:1614">
      <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-warning,#92400e)] whitespace-nowrap" data-node-id="17:1613">
        Pending Approval
      </Copy>
    </div>
  );
}

export default function V2MobileRentApprovalQueueLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="52:19580" data-name="V2 / Mobile — Rent approval queue / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="52:19581" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="52:19582">
          9:41
        </Copy>
        <Region className="h-[18px] relative shrink-0 w-[71px]" data-node-id="52:19583" data-name="Device status">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDeviceStatus} />
        </Region>
      </Region>
      <Region caption="Ananya Residences Meera Shah · Owner workspace" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="52:19587" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="52:19588" data-name="building-2">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
        </Region>
        <Region caption="Ananya Residences Meera Shah · Owner workspace" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="52:19589" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19590">
            Ananya Residences
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19591">
            Meera Shah · Owner workspace
          </Copy>
        </Region>
        <Region className="relative shrink-0 size-[20px]" data-node-id="52:19592" data-name="bell">
          <div className="absolute bottom-1/4 left-0 right-0 top-0">
            <img alt="" className="block max-w-none size-full" src={imgBell} />
          </div>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col gap-[12px] h-[658px] items-start overflow-clip pb-[10px] pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="52:19593" data-name="Viewport content">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19594">
          Rent approvals
        </Copy>
        <Region caption="3 submissions · ₹27,000 October 2026 · awaiting owner review" className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19595" data-name="Pending summary">
          <Region caption="3 submissions · ₹27,000 October 2026 · awaiting owner review" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="52:19596" data-name="Review total">
            <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19597">
              3 submissions · ₹27,000
            </Copy>
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-warning,#92400e)] w-full" data-node-id="52:19598">
              October 2026 · awaiting owner review
            </Copy>
          </Region>
        </Region>
        <Region caption="Unit, tenant, month or reference" className="content-stretch flex flex-col gap-[7px] h-[48px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19599" data-name="Search records">
          <Region field="Search records" caption="Unit, tenant, month or reference" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:19599;17:1633" data-name="Input">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="I52:19599;17:1634">
              Unit, tenant, month or reference
            </Copy>
            <Region className="relative shrink-0 size-[18px]" data-node-id="I52:19599;17:1635" data-name="search">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
            </Region>
          </Region>
        </Region>
        <Region caption="Pending 3 Approved Rejected" className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19605" data-name="Record filters">
          <Region caption="Pending 3" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:19606" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:19607">
              Pending 3
            </Copy>
          </Region>
          <Region caption="Approved" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:19608" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:19609">
              Approved
            </Copy>
          </Region>
          <Region caption="Rejected" className="bg-[var(--rm-surface-card,white)] content-stretch flex h-[40px] items-center overflow-clip px-[10px] relative rounded-[8px] shrink-0" data-node-id="52:19610" data-name="Filter">
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="52:19611">
              Rejected
            </Copy>
          </Region>
        </Region>
        <Region className="bg-[var(--rm-surface-card,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="52:19612" data-name="Pending submissions">
          <Region caption="F2 · Priya Raman ₹9,000 October 2026 · UPI · Tenant submission Review →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex flex-col gap-[3px] h-[100px] items-start overflow-clip pb-[4px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="52:19613" data-name="Submission">
            <Region caption="F2 · Priya Raman ₹9,000" className="[word-break:break-word] content-stretch flex font-sans font-semibold gap-[8px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19614" data-name="Rent record">
              <Copy className="flex-[1_0_0] min-w-px relative" data-node-id="52:19615">
                F2 · Priya Raman
              </Copy>
              <Copy className="relative shrink-0 whitespace-nowrap" data-node-id="52:19616">
                ₹9,000
              </Copy>
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19617">
              October 2026 · UPI · Tenant submission
            </Copy>
            <Region caption="Review →" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="52:19618" data-name="Review action">
              <PaymentStatus className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
              <Region caption="Review →" className="content-stretch flex h-[44px] items-center overflow-clip relative shrink-0" data-node-id="52:19622" data-name="Review submission">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:19623">
                  Review →
                </Copy>
              </Region>
            </Region>
          </Region>
          <Region caption="F3 · Karthik Selvan ₹8,000 October 2026 · UPI · Tenant submission Review →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex flex-col gap-[3px] h-[100px] items-start overflow-clip pb-[4px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="52:19624" data-name="Submission">
            <Region caption="F3 · Karthik Selvan ₹8,000" className="[word-break:break-word] content-stretch flex font-sans font-semibold gap-[8px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19625" data-name="Rent record">
              <Copy className="flex-[1_0_0] min-w-px relative" data-node-id="52:19626">
                F3 · Karthik Selvan
              </Copy>
              <Copy className="relative shrink-0 whitespace-nowrap" data-node-id="52:19627">
                ₹8,000
              </Copy>
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19628">
              October 2026 · UPI · Tenant submission
            </Copy>
            <Region caption="Review →" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="52:19629" data-name="Review action">
              <PaymentStatus className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
              <Region caption="Review →" className="content-stretch flex h-[44px] items-center overflow-clip relative shrink-0" data-node-id="52:19633" data-name="Review submission">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:19634">
                  Review →
                </Copy>
              </Region>
            </Region>
          </Region>
          <Region caption="S1 · Meena Subramanian ₹10,000 October 2026 · UPI · Tenant submission Review →" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex flex-col gap-[3px] h-[100px] items-start overflow-clip pb-[4px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="52:19635" data-name="Submission">
            <Region caption="S1 · Meena Subramanian ₹10,000" className="[word-break:break-word] content-stretch flex font-sans font-semibold gap-[8px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19636" data-name="Rent record">
              <Copy className="flex-[1_0_0] min-w-px relative" data-node-id="52:19637">
                S1 · Meena Subramanian
              </Copy>
              <Copy className="relative shrink-0 whitespace-nowrap" data-node-id="52:19638">
                ₹10,000
              </Copy>
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19639">
              October 2026 · UPI · Tenant submission
            </Copy>
            <Region caption="Review →" className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="52:19640" data-name="Review action">
              <PaymentStatus className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
              <Region caption="Review →" className="content-stretch flex h-[44px] items-center overflow-clip relative shrink-0" data-node-id="52:19644" data-name="Review submission">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:19645">
                  Review →
                </Copy>
              </Region>
            </Region>
          </Region>
        </Region>
        <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19646">
          Pending is excluded from rent received. These ₹27,000 remain part of ₹36,500 outstanding.
        </Copy>
      </Region>
      <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="52:19647" data-name="Owner navigation">
        <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:19647;17:1778" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:19647;17:1779" data-name="layout-dashboard">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:19647;17:1781">
            Dashboard
          </Copy>
        </Region>
        <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:19647;17:1782" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:19647;17:1783" data-name="house">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:19647;17:1785">
            Houses
          </Copy>
        </Region>
        <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:19647;17:1786" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:19647;17:1787" data-name="badge-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I52:19647;17:1789">
            Approvals · 3
          </Copy>
        </Region>
        <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I52:19647;17:1790" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I52:19647;17:1791" data-name="menu">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I52:19647;17:1793">
            More
          </Copy>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="52:19664" data-name="Home indicator" />
    </Region>
  );
}
