import { Region, Copy } from '../ScreenControls'
const imgDeviceStatus = "/frame-icons/52_20096.svg";
const imgArrowLeft = "/frame-icons/52_20101.svg";
const imgChevronDown = "/frame-icons/I52_20135_17_1642.svg";
const imgCalendarDays = "/frame-icons/I52_20117_17_1656.svg";
const imgCalendar = "/frame-icons/I52_20128_17_1649.svg";

export default function V2MobileManualRentEntryLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="52:20093" data-name="V2 / Mobile — Manual rent entry / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="52:20094" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="52:20095">
          9:41
        </Copy>
        <Region className="h-[18px] relative shrink-0 w-[71px]" data-node-id="52:20096" data-name="Device status">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDeviceStatus} />
        </Region>
      </Region>
      <Region caption="Manual payments Ananya Residences · Owner only" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="52:20100" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="52:20101" data-name="arrow-left">
          <div className="absolute inset-[-3.01%_0_-3.01%_-6.01%]">
            <img alt="" className="block max-w-none size-full" src={imgArrowLeft} />
          </div>
        </Region>
        <Region caption="Manual payments Ananya Residences · Owner only" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="52:20102" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20103">
            Manual payments
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20104">
            Ananya Residences · Owner only
          </Copy>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col gap-[12px] h-[720px] items-start overflow-clip pb-[10px] pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="52:20105" data-name="Viewport content">
        <Region caption="Manual rent entry S2 · Ravi Krishnan · Owner only · Unsaved" className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="52:20106" data-name="Entry introduction">
          <Copy className="font-sans font-semibold relative shrink-0 text-[20px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20107">
            Manual rent entry
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20108">
            S2 · Ravi Krishnan · Owner only · Unsaved
          </Copy>
        </Region>
        <Region className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20109" data-name="Unsaved rent entry">
          <Region caption="House S2 Rent month October 2026" className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20110" data-name="Rent selection">
            <Region caption="House S2" className="content-stretch flex flex-[1_0_0] flex-col gap-[7px] h-[74px] items-start min-w-px overflow-clip relative" data-node-id="52:20111" data-name="House">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="I52:20111;17:1639">
                House
              </Copy>
              <Region field="House" caption="S2" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20111;17:1640" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="I52:20111;17:1641">
                  S2
                </Copy>
                <Region className="relative shrink-0 size-[18px]" data-node-id="I52:20111;17:1642" data-name="chevron-down">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
                </Region>
              </Region>
            </Region>
            <Region caption="Rent month October 2026" className="content-stretch flex flex-[1_0_0] flex-col gap-[7px] h-[74px] items-start min-w-px overflow-clip relative" data-node-id="52:20117" data-name="Rent month">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="I52:20117;17:1653">
                Rent month
              </Copy>
              <Region field="Rent month" caption="October 2026" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20117;17:1654" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="I52:20117;17:1655">
                  October 2026
                </Copy>
                <Region className="relative shrink-0 size-[18px]" data-node-id="I52:20117;17:1656" data-name="calendar-days">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCalendarDays} />
                </Region>
              </Region>
            </Region>
          </Region>
          <Region caption="Amount received ₹9,500 Date received 21 Oct 2026" className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20123" data-name="Amount and date">
            <Region caption="Amount received ₹9,500" className="content-stretch flex flex-[1_0_0] flex-col gap-[7px] h-[74px] items-start min-w-px overflow-clip relative" data-node-id="52:20124" data-name="Amount received">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="I52:20124;17:1627">
                Amount received
              </Copy>
              <Region field="Amount received" caption="₹9,500" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center min-h-[48px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20124;17:1628" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="I52:20124;17:1629">
                  ₹9,500
                </Copy>
              </Region>
            </Region>
            <Region caption="Date received 21 Oct 2026" className="content-stretch flex flex-[1_0_0] flex-col gap-[7px] h-[74px] items-start min-w-px overflow-clip relative" data-node-id="52:20128" data-name="Date received">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="I52:20128;17:1646">
                Date received
              </Copy>
              <Region field="Date received" caption="21 Oct 2026" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20128;17:1647" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="I52:20128;17:1648">
                  21 Oct 2026
                </Copy>
                <Region className="relative shrink-0 size-[18px]" data-node-id="I52:20128;17:1649" data-name="calendar">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCalendar} />
                </Region>
              </Region>
            </Region>
          </Region>
          <Region caption="Method Cash Received by Meera Shah" className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20134" data-name="Receipt details">
            <Region caption="Method Cash" className="content-stretch flex flex-[1_0_0] flex-col gap-[7px] h-[74px] items-start min-w-px overflow-clip relative" data-node-id="52:20135" data-name="Method">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="I52:20135;17:1639">
                Method
              </Copy>
              <Region field="Method" caption="Cash" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20135;17:1640" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="I52:20135;17:1641">
                  Cash
                </Copy>
                <Region className="relative shrink-0 size-[18px]" data-node-id="I52:20135;17:1642" data-name="chevron-down">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
                </Region>
              </Region>
            </Region>
            <Region caption="Received by Meera Shah" className="content-stretch flex flex-[1_0_0] flex-col gap-[7px] h-[74px] items-start min-w-px overflow-clip relative" data-node-id="52:20141" data-name="Received by">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="I52:20141;17:1627">
                Received by
              </Copy>
              <Region field="Received by" caption="Meera Shah" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center min-h-[48px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20141;17:1628" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="I52:20141;17:1629">
                  Meera Shah
                </Copy>
              </Region>
            </Region>
          </Region>
          <Region caption="Receipt / reference CASH-1021-S2 Note October rent received in person." className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20145" data-name="Reference and note">
            <Region caption="Receipt / reference CASH-1021-S2" className="content-stretch flex flex-col gap-[7px] h-[74px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20146" data-name="Receipt / reference">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="I52:20146;17:1627">
                Receipt / reference
              </Copy>
              <Region field="Receipt / reference" caption="CASH-1021-S2" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center min-h-[48px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20146;17:1628" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="I52:20146;17:1629">
                  CASH-1021-S2
                </Copy>
              </Region>
            </Region>
            <Region caption="Note October rent received in person." className="content-stretch flex flex-col gap-[7px] h-[74px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20150" data-name="Note">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="I52:20150;17:1627">
                Note
              </Copy>
              <Region field="Note" caption="October rent received in person." className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-center min-h-[48px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="I52:20150;17:1628" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="I52:20150;17:1629">
                  October rent received in person.
                </Copy>
              </Region>
            </Region>
          </Region>
        </Region>
        <Region caption="+ Add receipt / attachment (optional)" className="bg-[var(--rm-surface-background,#f7f8fa)] border border-[var(--rm-border-default,#e4e7ec)] border-dashed content-stretch flex flex-col h-[44px] items-center overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:20154" data-name="Optional receipt">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] text-center w-[min-content]" data-node-id="I52:20154;17:1668">
            + Add receipt / attachment (optional)
          </Copy>
        </Region>
        <Region caption="Received ₹0 · Outstanding before ₹9,500 Entry ₹9,500 → ₹0 outstanding only if confirmed" className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[3px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 text-[12px] w-full" data-node-id="52:20159" data-name="S2 balance preview">
          <Copy className="relative shrink-0 text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:20160">
            Received ₹0 · Outstanding before ₹9,500
          </Copy>
          <Copy className="relative shrink-0 text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="52:20161">
            Entry ₹9,500 → ₹0 outstanding only if confirmed
          </Copy>
        </Region>
        <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:20162">
          Method concepts: Cash / UPI / Bank transfer / Other. Confirm business rules. Not a tenant submission.
        </Copy>
        <Region caption="Cancel Review before recording" className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:20163" data-name="Entry actions">
          <Region caption="Cancel" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex h-[48px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-[86px]" data-node-id="52:20164" data-name="Action">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I52:20164;17:1588">
              Cancel
            </Copy>
          </Region>
          <Region caption="Review before recording" className="bg-[var(--rm-brand-forest,#166534)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex flex-[1_0_0] h-[48px] items-center justify-center min-h-[48px] min-w-px overflow-clip px-[16px] py-[12px] relative rounded-[8px]" data-node-id="52:20167" data-name="Action">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-destructive,white)] text-center" data-node-id="I52:20167;17:1585">
              Review before recording
            </Copy>
          </Region>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="52:20169" data-name="Home indicator" />
    </Region>
  );
}
