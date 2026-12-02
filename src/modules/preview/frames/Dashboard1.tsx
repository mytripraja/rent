import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/41_14244.svg";
const imgIosWifiSignal = "/frame-icons/41_14247.svg";
const imgIosBatteryFull = "/frame-icons/41_14250.svg";
const imgBuilding2 = "/frame-icons/41_14253.svg";
const imgBell = "/frame-icons/41_14256.svg";
const imgBadgeCheck = "/frame-icons/41_14259.svg";
const imgChevronRight = "/frame-icons/41_14262.svg";
const imgCircleAlert = "/frame-icons/41_14265.svg";
const imgChevronRight1 = "/frame-icons/41_14268.svg";
const imgCirclePlus = "/frame-icons/41_14271.svg";
const imgBadgeCheck1 = "/frame-icons/41_14274.svg";
const imgPencilLine = "/frame-icons/41_14277.svg";
const imgReceipt = "/frame-icons/41_14280.svg";
const imgUserPlus = "/frame-icons/41_14283.svg";
const imgMegaphone = "/frame-icons/41_14286.svg";
const imgWrench = "/frame-icons/41_14289.svg";
const imgUpload = "/frame-icons/41_14292.svg";
const imgCircleCheck = "/frame-icons/41_14295.svg";
const imgLayoutDashboard = "/frame-icons/I41_13204_17_1779.svg";
const imgHouse = "/frame-icons/I41_13204_17_1783.svg";
const imgBadgeCheck2 = "/frame-icons/I41_13204_17_1787.svg";
const imgMenu = "/frame-icons/I41_13204_17_1791.svg";

export default function V2MobileOwnerDashboardLight() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex flex-col items-start relative size-full" data-node-id="41:13117" data-name="V2 / Mobile — Owner dashboard / Light">
      <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="41:13118" data-name="System status">
        <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="41:13119">
          9:41
        </Copy>
        <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="41:13120" data-name="Device status">
          <Region className="relative shrink-0 size-[18px]" data-node-id="41:14244" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </Region>
          <Region className="relative shrink-0 size-[18px]" data-node-id="41:14247" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </Region>
          <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="41:14250" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </Region>
        </Region>
      </Region>
      <Region caption="Ananya Residences Meera Shah · Owner workspace" className="content-stretch flex gap-[10px] h-[56px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="41:13124" data-name="Property toolbar">
        <Region className="relative shrink-0 size-[20px]" data-node-id="41:14253" data-name="building-2">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
        </Region>
        <Region caption="Ananya Residences Meera Shah · Owner workspace" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13126" data-name="Context">
          <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13127">
            Ananya Residences
          </Copy>
          <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13128">
            Meera Shah · Owner workspace
          </Copy>
        </Region>
        <Region className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[44px]" data-node-id="41:13129" data-name="Notifications">
          <Region className="relative shrink-0 size-[20px]" data-node-id="41:14256" data-name="bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
          </Region>
        </Region>
      </Region>
      <Region className="content-stretch flex flex-col h-[658px] items-start overflow-clip pb-[10px] pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="41:13131" data-name="Viewport content">
        <Region className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13132" data-name="Dashboard overview">
          <Region caption="Overview Oct 2026⌄" className="[word-break:break-word] content-stretch flex font-sans font-semibold items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:13133" data-name="Heading and period">
            <Copy className="flex-[1_0_0] min-w-px relative text-[24px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13134">
              Overview
            </Copy>
            <Copy className="relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13135">
              Oct 2026⌄
            </Copy>
          </Region>
          <Region caption="RENT RECEIVED 19% collected ₹8,500 of ₹45,000 expected ₹36,500 outstanding 6 houses · 5 occupied · 1 vacant" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="41:13136" data-name="October rent collection">
            <Region caption="RENT RECEIVED 19% collected" className="[word-break:break-word] content-stretch flex items-start justify-between not-italic overflow-clip relative shrink-0 text-[12px] w-full whitespace-nowrap" data-node-id="41:13137" data-name="Collection heading">
              <Copy aggregateReceived className="font-sans font-normal leading-[1.45] relative shrink-0 text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13138">
                RENT RECEIVED
              </Copy>
              <Copy aggregateReceived className="font-sans font-semibold leading-[normal] relative shrink-0 text-[color:var(--rm-brand-forest,#166534)]" data-node-id="41:13139">
                19% collected
              </Copy>
            </Region>
            <Region caption="₹8,500 of ₹45,000 expected" className="[word-break:break-word] content-stretch flex items-baseline justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="41:13140" data-name="Rent amounts">
              <Copy aggregateReceived className="font-sans font-semibold relative shrink-0 text-[26px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13141">
                ₹8,500
              </Copy>
              <Copy aggregateReceived className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13142">
                of ₹45,000 expected
              </Copy>
            </Region>
            <Region className="bg-[var(--rm-border-default,#e4e7ec)] content-stretch flex h-[6px] items-start overflow-clip relative rounded-[4px] shrink-0 w-full" data-node-id="41:13143" data-name="October collection chart">
              <Region className="bg-[var(--rm-chart-received,#166534)] h-[6px] relative rounded-[4px] shrink-0 w-[60px]" data-node-id="41:13144" data-name="Received share" />
            </Region>
            <Region caption="₹36,500 outstanding 6 houses · 5 occupied · 1 vacant" className="[word-break:break-word] content-stretch flex items-start justify-between not-italic overflow-clip relative shrink-0 text-[12px] w-full whitespace-nowrap" data-node-id="41:13145" data-name="Outstanding and occupancy">
              <Copy aggregateReceived className="font-sans font-semibold leading-[normal] relative shrink-0 text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13146">
                ₹36,500 outstanding
              </Copy>
              <Copy aggregateReceived className="font-sans font-normal leading-[1.45] relative shrink-0 text-[color:var(--rm-text-secondary,#667085)]" data-node-id="41:13147">
                6 houses · 5 occupied · 1 vacant
              </Copy>
            </Region>
          </Region>
          <Region caption="Approve rent · 3 submissions ₹27,000 · included in outstanding S2 · Ravi Krishnan · ₹9,500 overdue" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13148" data-name="Needs action">
            <Region caption="Approve rent · 3 submissions ₹27,000 · included in outstanding" className="bg-[var(--rm-surface-warning,#fffaeb)] content-stretch flex gap-[10px] items-center overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="41:13149" data-name="Approval task">
              <Region className="relative shrink-0 size-[20px]" data-node-id="41:14259" data-name="badge-check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
              </Region>
              <Region caption="Approve rent · 3 submissions ₹27,000 · included in outstanding" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="41:13151" data-name="Task">
                <Copy className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13152">
                  Approve rent · 3 submissions
                </Copy>
                <Copy className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-warning,#92400e)] w-full" data-node-id="41:13153">
                  ₹27,000 · included in outstanding
                </Copy>
              </Region>
              <Region className="relative shrink-0 size-[20px]" data-node-id="41:14262" data-name="chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronRight} />
              </Region>
            </Region>
            <Region caption="S2 · Ravi Krishnan · ₹9,500 overdue" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13155" data-name="Overdue alert">
              <Region className="relative shrink-0 size-[16px]" data-node-id="41:14265" data-name="circle-alert">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCircleAlert} />
              </Region>
              <Copy aggregateReceived className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-status-error,#dc2626)]" data-node-id="41:13157">
                S2 · Ravi Krishnan · ₹9,500 overdue
              </Copy>
              <Region className="relative shrink-0 size-[16px]" data-node-id="41:14268" data-name="chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronRight1} />
              </Region>
            </Region>
          </Region>
          <Region caption="Water · 5 unpaid × ₹450 ₹2,250 unpaid Owner-collectible EB ₹2,500 · excludes F1" className="[word-break:break-word] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid border-t content-stretch flex gap-[12px] items-start leading-[1.45] not-italic overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="41:13159" data-name="Utility balances">
            <Region caption="Water · 5 unpaid × ₹450 ₹2,250 unpaid" className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="41:13160" data-name="Water balance">
              <Copy aggregateReceived className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13161">
                Water · 5 unpaid × ₹450
              </Copy>
              <Copy aggregateReceived className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13162">
                ₹2,250 unpaid
              </Copy>
            </Region>
            <Region caption="Owner-collectible EB ₹2,500 · excludes F1" className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="41:13163" data-name="EB balance">
              <Copy aggregateReceived className="font-sans font-normal relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="41:13164">
                Owner-collectible EB
              </Copy>
              <Copy aggregateReceived className="font-sans font-semibold relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13165">
                ₹2,500 · excludes F1
              </Copy>
            </Region>
          </Region>
          <Region caption="Quick actions Add payment Approve rent Manual entry Add bill Add tenant" className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13166" data-name="Quick actions">
            <Copy aggregateReceived className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="41:13167">
              Quick actions
            </Copy>
            <Region caption="Add payment Approve rent Manual entry Add bill Add tenant" className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13168" data-name="Actions">
              <Region caption="Add payment" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:13169" data-name="Quick action">
                <Region className="relative shrink-0 size-[20px]" data-node-id="41:14271" data-name="circle-plus">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCirclePlus} />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] min-w-full not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] text-center w-[min-content]" data-node-id="41:13171">
                  Add payment
                </Copy>
              </Region>
              <Region caption="Approve rent" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:13172" data-name="Quick action">
                <Region className="relative shrink-0 size-[20px]" data-node-id="41:14274" data-name="badge-check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck1} />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] min-w-full not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] text-center w-[min-content]" data-node-id="41:13174">
                  Approve rent
                </Copy>
              </Region>
              <Region caption="Manual entry" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:13175" data-name="Quick action">
                <Region className="relative shrink-0 size-[20px]" data-node-id="41:14277" data-name="pencil-line">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPencilLine} />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] min-w-full not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] text-center w-[min-content]" data-node-id="41:13177">
                  Manual entry
                </Copy>
              </Region>
              <Region caption="Add bill" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:13178" data-name="Quick action">
                <Region className="relative shrink-0 size-[20px]" data-node-id="41:14280" data-name="receipt">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgReceipt} />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] min-w-full not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] text-center w-[min-content]" data-node-id="41:13180">
                  Add bill
                </Copy>
              </Region>
              <Region caption="Add tenant" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="41:13181" data-name="Quick action">
                <Region className="relative shrink-0 size-[20px]" data-node-id="41:14283" data-name="user-plus">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUserPlus} />
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] min-w-full not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] text-center w-[min-content]" data-node-id="41:13183">
                  Add tenant
                </Copy>
              </Region>
            </Region>
          </Region>
          <Region className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="41:13184" data-name="Recent activity">
            <Region caption="Recent activity View all →" className="[word-break:break-word] content-stretch flex font-sans font-semibold items-start justify-between not-italic overflow-clip relative shrink-0 w-full" data-node-id="41:13185" data-name="Section heading">
              <Copy aggregateReceived className="flex-[1_0_0] leading-[1.45] min-w-px relative text-[16px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13186">
                Recent activity
              </Copy>
              <Copy aggregateReceived className="leading-[normal] relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="41:13187">
                View all →
              </Copy>
            </Region>
            <Region caption="Water notice published 20 Oct 2026" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13188" data-name="Activity">
              <Region className="relative shrink-0 size-[14px]" data-node-id="41:14286" data-name="megaphone">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone} />
              </Region>
              <Copy aggregateReceived className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13190">
                Water notice published
              </Copy>
              <Copy aggregateReceived className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13191">
                20 Oct 2026
              </Copy>
            </Region>
            <Region caption="F1 · Kitchen tap leak In progress" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13192" data-name="Activity">
              <Region className="relative shrink-0 size-[14px]" data-node-id="41:14289" data-name="wrench">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWrench} />
              </Region>
              <Copy aggregateReceived className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13194">
                F1 · Kitchen tap leak
              </Copy>
              <Copy aggregateReceived className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13195">
                In progress
              </Copy>
            </Region>
            <Region caption="F2 · Priya · ₹9,000 proof 18 Oct · Pending Approval" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13196" data-name="Activity">
              <Region className="relative shrink-0 size-[14px]" data-node-id="41:14292" data-name="upload">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUpload} />
              </Region>
              <Copy aggregateReceived className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13198">
                F2 · Priya · ₹9,000 proof
              </Copy>
              <Copy aggregateReceived className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13199">
                18 Oct · Pending Approval
              </Copy>
            </Region>
            <Region caption="F1 · ₹8,500 approved 03 Oct 2026" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="41:13200" data-name="Activity">
              <Region className="relative shrink-0 size-[14px]" data-node-id="41:14295" data-name="circle-check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCircleCheck} />
              </Region>
              <Copy aggregateReceived className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[12px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="41:13202">
                F1 · ₹8,500 approved
              </Copy>
              <Copy aggregateReceived className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="41:13203">
                03 Oct 2026
              </Copy>
            </Region>
          </Region>
        </Region>
      </Region>
      <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="41:13204" data-name="Owner navigation">
        <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13204;17:1778" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13204;17:1779" data-name="layout-dashboard">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="I41:13204;17:1781">
            Dashboard
          </Copy>
        </Region>
        <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13204;17:1782" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13204;17:1783" data-name="house">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13204;17:1785">
            Houses
          </Copy>
        </Region>
        <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13204;17:1786" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13204;17:1787" data-name="badge-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck2} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13204;17:1789">
            Approvals · 3
          </Copy>
        </Region>
        <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="I41:13204;17:1790" data-name="Navigation item">
          <Region className="relative shrink-0 size-[20px]" data-node-id="I41:13204;17:1791" data-name="menu">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
          </Region>
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="I41:13204;17:1793">
            More
          </Copy>
        </Region>
      </Region>
      <Region className="absolute bg-[var(--rm-text-primary,#17211b)] bottom-[8px] h-[4px] left-[135px] rounded-[4px] w-[120px]" data-node-id="41:13221" data-name="Home indicator" />
    </Region>
  );
}
