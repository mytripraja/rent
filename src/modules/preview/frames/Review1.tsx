import { Region, Copy } from '../ScreenControls'
const imgDeviceStatus = "/frame-icons/52_19869.svg";
const imgArrowLeft = "/frame-icons/52_19874.svg";
const imgInfo = "/frame-icons/52_21126.svg";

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

export default function V2MobileReviewRentPaymentLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="52:19866" data-name="V2 / Mobile — Review rent payment / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="52:19867" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="52:19868">
          9:41
        </Copy>
        <Region className="h-[18px] relative shrink-0 w-[71px]" data-node-id="52:19869" data-name="Device status">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDeviceStatus} />
        </Region>
      </Region>
      <Region caption="Rent approvals · 3 pending Ananya Residences · Owner only" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="52:19873" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="52:19874" data-name="arrow-left">
          <div className="absolute inset-[-3.01%_0_-3.01%_-6.01%]">
            <img alt="" className="block max-w-none size-full" src={imgArrowLeft} />
          </div>
        </Region>
        <Region caption="Rent approvals · 3 pending Ananya Residences · Owner only" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="52:19875" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19876">
            Rent approvals · 3 pending
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19877">
            Ananya Residences · Owner only
          </Copy>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col gap-[12px] h-[720px] items-start overflow-clip pb-[10px] pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="52:19878" data-name="Viewport content">
        <Region caption="Review rent payment F2 · Priya Raman · October 2026" className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19879" data-name="Payment introduction">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="52:19880">
            Review rent payment
          </Copy>
          <Region caption="F2 · Priya Raman · October 2026" className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19881" data-name="Payment identity">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="52:19882">
              F2 · Priya Raman · October 2026
            </Copy>
          </Region>
          <PaymentStatus className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" />
        </Region>
        <Region className="[word-break:break-word] bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[6px] items-start not-italic overflow-clip p-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="52:19886" data-name="Submitted payment evidence">
          <Region caption="F2_Oct_UPI.png View proof ↗" className="content-stretch flex font-sans font-semibold items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="52:19887" data-name="Attachment toolbar">
            <Copy className="flex-[1_0_0] leading-[1.45] min-w-px relative text-[13px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="52:19888">
              F2_Oct_UPI.png
            </Copy>
            <Copy className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="52:19889">
              View proof ↗
            </Copy>
          </Region>
          <Region caption="FICTIONAL PROOF · DESIGN SAMPLE ₹9,000 UPI · 18 Oct 2026 · 10:42 AM UTR 628410629031" className="bg-[var(--rm-surface-inset,#f7f8fa)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[4px] items-center justify-center leading-[1.45] min-h-[124px] overflow-clip p-[10px] relative rounded-[8px] shrink-0 text-center w-full" data-node-id="52:19890" data-name="Fictional payment proof">
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19891">
              FICTIONAL PROOF · DESIGN SAMPLE
            </Copy>
            <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19892">
              ₹9,000
            </Copy>
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19893">
              UPI · 18 Oct 2026 · 10:42 AM
            </Copy>
            <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19894">
              UTR 628410629031
            </Copy>
          </Region>
          <Copy className="font-sans font-normal leading-[1.45] relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19895">
            Submitted 18 Oct 2026 · 10:44 AM · Tenant submission
          </Copy>
        </Region>
        <Region caption="Monthly rent ₹9,000 Received ₹0 Outstanding ₹9,000 September ₹9,000 · Approved 03 Sep 2026" className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="52:19896" data-name="Rent context">
          <Region caption="Monthly rent ₹9,000 Received ₹0 Outstanding ₹9,000" className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19897" data-name="Before review balances">
            <Region caption="Monthly rent ₹9,000" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="52:19898" data-name="Balance">
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19899">
                Monthly rent
              </Copy>
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19900">
                ₹9,000
              </Copy>
            </Region>
            <Region caption="Received ₹0" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="52:19901" data-name="Balance">
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19902">
                Received
              </Copy>
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19903">
                ₹0
              </Copy>
            </Region>
            <Region caption="Outstanding ₹9,000" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="52:19904" data-name="Balance">
              <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19905">
                Outstanding
              </Copy>
              <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19906">
                ₹9,000
              </Copy>
            </Region>
          </Region>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19907">
            September ₹9,000 · Approved 03 Sep 2026
          </Copy>
        </Region>
        <Region caption="Check actual receipt before deciding. A screenshot alone is not bank verification." className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex gap-[8px] items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19908" data-name="Receipt guidance">
          <Region className="relative shrink-0 size-[16px]" data-node-id="52:21126" data-name="info">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInfo} />
          </Region>
          <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-warning,#92400e)]" data-node-id="52:19910">
            Check actual receipt before deciding. A screenshot alone is not bank verification.
          </Copy>
        </Region>
        <Region caption="If rejecting · reason shown to tenant (required) The screenshot does not show a completed transfer. Please check the final status in your UPI app." className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19911" data-name="Rejection reason">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="52:19912">
            If rejecting · reason shown to tenant (required)
          </Copy>
          <Region caption="The screenshot does not show a completed transfer. Please check the final status in your UPI app." className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex flex-col items-start overflow-clip p-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="52:19913" data-name="Reason input">
            <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19914">
              The screenshot does not show a completed transfer. Please check the final status in your UPI app.
            </Copy>
          </Region>
        </Region>
        <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="52:19915">
          Approval continues to confirmation; nothing is approved yet.
        </Copy>
        <Region caption="Reject with reason Approve ₹9,000 →" className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="52:19916" data-name="Review decisions">
          <Region caption="Reject with reason" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex flex-[1_0_0] h-[48px] items-center justify-center min-h-[48px] min-w-px overflow-clip px-[16px] py-[12px] relative rounded-[8px]" data-node-id="52:19917" data-name="Action">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-brand-forest,#166534)] text-center" data-node-id="I52:19917;17:1588">
              Reject with reason
            </Copy>
          </Region>
          <Region caption="Approve ₹9,000 →" className="bg-[var(--rm-brand-forest,#166534)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex flex-[1_0_0] h-[48px] items-center justify-center min-h-[48px] min-w-px overflow-clip px-[16px] py-[12px] relative rounded-[8px]" data-node-id="52:19920" data-name="Action">
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-destructive,white)] text-center" data-node-id="I52:19920;17:1585">
              Approve ₹9,000 →
            </Copy>
          </Region>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="52:19922" data-name="Home indicator" />
    </Region>
  );
}
