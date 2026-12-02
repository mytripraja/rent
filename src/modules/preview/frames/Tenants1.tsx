import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/16_2838.svg";
const imgIosWifiSignal = "/frame-icons/16_2841.svg";
const imgIosBatteryFull = "/frame-icons/16_2844.svg";
const imgBuilding2 = "/frame-icons/16_2847.svg";
const imgBell = "/frame-icons/16_2850.svg";
const imgPlus = "/frame-icons/16_2853.svg";
const imgSearch = "/frame-icons/16_2856.svg";
const imgInfo = "/frame-icons/16_2859.svg";
const imgLayoutDashboard = "/frame-icons/16_2862.svg";
const imgHouse = "/frame-icons/16_2865.svg";
const imgBadgeCheck = "/frame-icons/16_2868.svg";
const imgMenu = "/frame-icons/16_2871.svg";

export default function Component05MobileTenantDirectory() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex items-start relative size-full" data-node-id="16:744" data-name="05 / Mobile — Tenant directory">
      <Region className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-[844px] min-w-px relative" data-node-id="16:745" data-name="Workspace">
        <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="16:746" data-name="System status">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="16:747">
            9:41
          </Copy>
          <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="16:748" data-name="Device status">
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:2838" data-name="ios-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
            </Region>
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:2841" data-name="ios-wifi-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
            </Region>
            <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="16:2844" data-name="ios-battery-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
            </Region>
          </Region>
        </Region>
        <Region caption="Ananya Residences MS" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="16:752" data-name="App bar">
          <Region caption="Ananya Residences" className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="16:753" data-name="Property identity">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:2847" data-name="building-2">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="16:755">
              Ananya Residences
            </Copy>
          </Region>
          <Region caption="MS" className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="16:756" data-name="Utilities">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:2850" data-name="bell">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
            </Region>
            <Region caption="MS" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[32px]" data-node-id="16:758" data-name="Profile">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:759">
                MS
              </Copy>
            </Region>
          </Region>
        </Region>
        <Region className="content-stretch flex flex-col gap-[24px] items-start min-h-[658px] p-[20px] relative shrink-0 w-full" data-node-id="16:760" data-name="Page content">
          <Region caption="PROPERTY WORKSPACE Tenants 5 residents · house, contact and rent at a glance" className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="16:761" data-name="Page heading">
            <Region caption="PROPERTY WORKSPACE Tenants 5 residents · house, contact and rent at a glance" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="16:762" data-name="Heading copy">
              <Copy className="font-sans font-semibold relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="16:763">
                PROPERTY WORKSPACE
              </Copy>
              <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:764">
                Tenants
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="16:765">
                5 residents · house, contact and rent at a glance
              </Copy>
            </Region>
          </Region>
          <Region caption="Add tenant" className="bg-[var(--rm-action-primary,#16a34a)] border border-[var(--rm-surface-card,white)] border-solid content-stretch flex gap-[8px] items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:766" data-name="Action">
            <Region className="relative shrink-0 size-[18px]" data-node-id="16:2853" data-name="plus">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
            </Region>
            <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)] text-center" data-node-id="16:768">
              Add tenant
            </Copy>
          </Region>
          <Region className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="16:769" data-name="Content regions">
            <Region caption="Find a tenant Name, phone or house" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:770" data-name="Field">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:771">
                Find a tenant
              </Copy>
              <Region field="Field" caption="Name, phone or house" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:772" data-name="Input">
                <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-secondary,#667085)]" data-node-id="16:773">
                  Name, phone or house
                </Copy>
                <Region className="relative shrink-0 size-[18px]" data-node-id="16:2856" data-name="search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
                </Region>
              </Region>
            </Region>
            <Region caption="All 5 Active Unassigned" className="content-start flex flex-wrap gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="16:775" data-name="Filters">
              <Region caption="All 5" className="bg-[var(--rm-surface-success,#eef7f0)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:776" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:777">
                  All 5
                </Copy>
              </Region>
              <Region caption="Active" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:778" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:779">
                  Active
                </Copy>
              </Region>
              <Region caption="Unassigned" className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch flex items-start min-h-[40px] overflow-clip px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-node-id="16:780" data-name="Filter">
                <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:781">
                  Unassigned
                </Copy>
              </Region>
            </Region>
            <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch drop-shadow-[0px_2px_4px_rgba(23,33,27,0.03)] flex flex-col gap-[16px] items-start p-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="16:782" data-name="Resident directory">
              <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[16px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="16:783">
                Resident directory
              </Copy>
              <Region caption="Arun Kumar F1 · +91 90000 01001 Rent ₹8,500 / month · Outstanding ₹0 Active ₹8,500" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:784" data-name="Record">
                <Region caption="Arun Kumar F1 · +91 90000 01001 Rent ₹8,500 / month · Outstanding ₹0 Active" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:785" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:786">
                    Arun Kumar
                  </Copy>
                  <div className="[word-break:break-word] font-sans font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:787">
                    <Copy className="leading-[1.45] mb-0">F1 · +91 90000 01001</Copy>
                    <Copy className="leading-[1.45]">Rent ₹8,500 / month · Outstanding ₹0</Copy>
                  </div>
                  <Region caption="Active" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:788" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:789">
                      Active
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:790">
                  ₹8,500
                </Copy>
              </Region>
              <Region caption="Priya Raman F2 · +91 90000 01002 Rent ₹9,000 / month · Outstanding ₹9,000 Active ₹9,000" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:791" data-name="Record">
                <Region caption="Priya Raman F2 · +91 90000 01002 Rent ₹9,000 / month · Outstanding ₹9,000 Active" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:792" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:793">
                    Priya Raman
                  </Copy>
                  <div className="[word-break:break-word] font-sans font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:794">
                    <Copy className="leading-[1.45] mb-0">F2 · +91 90000 01002</Copy>
                    <Copy className="leading-[1.45]">Rent ₹9,000 / month · Outstanding ₹9,000</Copy>
                  </div>
                  <Region caption="Active" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:795" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:796">
                      Active
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:797">
                  ₹9,000
                </Copy>
              </Region>
              <Region caption="Karthik Selvan F3 · +91 90000 01003 Rent ₹8,000 / month · Outstanding ₹8,000 Active ₹8,000" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:798" data-name="Record">
                <Region caption="Karthik Selvan F3 · +91 90000 01003 Rent ₹8,000 / month · Outstanding ₹8,000 Active" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:799" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:800">
                    Karthik Selvan
                  </Copy>
                  <div className="[word-break:break-word] font-sans font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:801">
                    <Copy className="leading-[1.45] mb-0">F3 · +91 90000 01003</Copy>
                    <Copy className="leading-[1.45]">Rent ₹8,000 / month · Outstanding ₹8,000</Copy>
                  </div>
                  <Region caption="Active" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:802" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:803">
                      Active
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:804">
                  ₹8,000
                </Copy>
              </Region>
              <Region caption="Meena Subramanian S1 · +91 90000 01004 Rent ₹10,000 / month · Outstanding ₹10,000 Active ₹10,000" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:805" data-name="Record">
                <Region caption="Meena Subramanian S1 · +91 90000 01004 Rent ₹10,000 / month · Outstanding ₹10,000 Active" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:806" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:807">
                    Meena Subramanian
                  </Copy>
                  <div className="[word-break:break-word] font-sans font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:808">
                    <Copy className="leading-[1.45] mb-0">S1 · +91 90000 01004</Copy>
                    <Copy className="leading-[1.45]">Rent ₹10,000 / month · Outstanding ₹10,000</Copy>
                  </div>
                  <Region caption="Active" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:809" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:810">
                      Active
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:811">
                  ₹10,000
                </Copy>
              </Region>
              <Region caption="Ravi Krishnan S2 · +91 90000 01005 Rent ₹9,500 / month · Outstanding ₹9,500 Active ₹9,500" className="border-[var(--rm-border-default,#e4e7ec)] border-b border-solid content-stretch flex gap-[12px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="16:812" data-name="Record">
                <Region caption="Ravi Krishnan S2 · +91 90000 01005 Rent ₹9,500 / month · Outstanding ₹9,500 Active" className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="16:813" data-name="Record information">
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--rm-text-primary,#17211b)] w-[min-content]" data-node-id="16:814">
                    Ravi Krishnan
                  </Copy>
                  <div className="[word-break:break-word] font-sans font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-[min-content]" data-node-id="16:815">
                    <Copy className="leading-[1.45] mb-0">S2 · +91 90000 01005</Copy>
                    <Copy className="leading-[1.45]">Rent ₹9,500 / month · Outstanding ₹9,500</Copy>
                  </div>
                  <Region caption="Active" className="bg-[var(--rm-surface-success,#eef7f0)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="16:816" data-name="Status">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] whitespace-nowrap" data-node-id="16:817">
                      Active
                    </Copy>
                  </Region>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--rm-text-primary,#17211b)] text-right whitespace-nowrap" data-node-id="16:818">
                  ₹9,500
                </Copy>
              </Region>
            </Region>
            <Region caption="Tenant accounts can only see their assigned house and shared records. Owner-only access settings are kept separate." className="bg-[var(--rm-surface-info,#eff6ff)] content-stretch flex gap-[10px] items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="16:819" data-name="Inline feedback">
              <Region className="relative shrink-0 size-[18px]" data-node-id="16:2859" data-name="info">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInfo} />
              </Region>
              <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[13px] text-[color:var(--rm-status-info,#2563eb)]" data-node-id="16:821">
                Tenant accounts can only see their assigned house and shared records. Owner-only access settings are kept separate.
              </Copy>
            </Region>
          </Region>
        </Region>
        <Region caption="Dashboard Houses Approvals · 3 More" className="bg-[var(--rm-surface-card,white)] border-[var(--rm-border-default,#e4e7ec)] border-solid border-t content-stretch flex h-[86px] items-start overflow-clip pb-[24px] pt-[10px] px-[12px] relative shrink-0 w-full" data-node-id="16:822" data-name="Admin navigation">
          <Region caption="Dashboard" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:823" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:2862" data-name="layout-dashboard">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayoutDashboard} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:825">
              Dashboard
            </Copy>
          </Region>
          <Region caption="Houses" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:826" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:2865" data-name="house">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:828">
              Houses
            </Copy>
          </Region>
          <Region caption="Approvals · 3" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:829" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:2868" data-name="badge-check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBadgeCheck} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:831">
              Approvals · 3
            </Copy>
          </Region>
          <Region caption="More" className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-center min-w-px overflow-clip relative" data-node-id="16:832" data-name="Navigation item">
            <Region className="relative shrink-0 size-[20px]" data-node-id="16:2871" data-name="menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </Region>
            <Copy className="[word-break:break-word] font-sans font-normal leading-[normal] not-italic relative shrink-0 text-[10px] text-[color:var(--rm-text-secondary,#667085)] whitespace-nowrap" data-node-id="16:834">
              More
            </Copy>
          </Region>
        </Region>
      </Region>
    </Region>
  );
}
