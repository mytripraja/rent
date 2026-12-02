import { Region, Copy } from '../ScreenControls'
const imgIosSignal = "/frame-icons/35_626.svg";
const imgIosWifiSignal = "/frame-icons/35_628.svg";
const imgIosBatteryFull = "/frame-icons/35_630.svg";
const imgBuilding2 = "/frame-icons/35_643.svg";
const imgEye = "/frame-icons/35_654.svg";

export default function SignInLightRefined() {
  return (
    <Region className="bg-[var(--rm-surface-background,#f7f8fa)] content-stretch flex items-start relative size-full" data-node-id="35:619" data-name="Sign in — Light · Refined">
      <Region className="absolute bg-[var(--rm-surface-background,#f7f8fa)] inset-0" data-node-id="35:620" data-name="background" />
      <Region className="absolute bg-[var(--rm-surface-success,#eef7f0)] h-[220px] left-0 right-0 top-0" data-node-id="35:621" data-name="top-accent" />
      <Region className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-[844px] min-w-px relative" data-node-id="35:622" data-name="Workspace">
        <Region caption="9:41" className="content-stretch flex h-[44px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="35:623" data-name="System status">
          <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] whitespace-nowrap" data-node-id="35:624">
            9:41
          </Copy>
          <Region className="content-stretch flex gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="35:625" data-name="Device status">
            <Region className="relative shrink-0 size-[18px]" data-node-id="35:626" data-name="ios-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
            </Region>
            <Region className="relative shrink-0 size-[18px]" data-node-id="35:628" data-name="ios-wifi-signal">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
            </Region>
            <Region className="h-[18px] relative shrink-0 w-[25px]" data-node-id="35:630" data-name="ios-battery-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
            </Region>
          </Region>
        </Region>
        <Region className="content-stretch flex flex-col gap-[24px] items-start min-h-[658px] p-[20px] relative shrink-0 w-full" data-node-id="35:632" data-name="Page content">
          <Region caption="RENTAL MANAGER Welcome back Sign in to manage your home, with clarity." className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="35:633" data-name="Page heading">
            <Region caption="RENTAL MANAGER Welcome back Sign in to manage your home, with clarity." className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="35:634" data-name="Heading copy">
              <Copy className="font-sans font-semibold relative shrink-0 text-[11px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="35:635">
                RENTAL MANAGER
              </Copy>
              <Copy className="font-sans font-semibold relative shrink-0 text-[24px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="35:636">
                Welcome back
              </Copy>
              <Copy className="font-sans font-normal relative shrink-0 text-[13px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="35:637">
                Sign in to manage your home, with clarity.
              </Copy>
            </Region>
          </Region>
          <Region className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="35:638" data-name="Content regions">
            <Region className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-node-id="35:639" data-name="Login layout">
              <Region className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="35:640" data-name="Sign-in form">
                <Region className="bg-[var(--rm-surface-card,white)] border border-[var(--rm-border-default,#e4e7ec)] border-solid content-stretch drop-shadow-[0px_2px_4px_rgba(0,0,0,0.04)] flex flex-col gap-[16px] items-start p-[20px] relative rounded-[16px] shrink-0 w-full" data-node-id="35:641" data-name="Card">
                  <Region caption="Rental Manager" className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="35:642" data-name="Brand">
                    <Region className="relative shrink-0 size-[32px]" data-node-id="35:643" data-name="building-2">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBuilding2} />
                    </Region>
                    <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[1.45] min-w-px not-italic relative text-[20px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="35:645">
                      Rental Manager
                    </Copy>
                  </Region>
                  <Region caption="Email or phone arun@example.test" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="35:646" data-name="Field">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="35:647">
                      Email or phone
                    </Copy>
                    <Region field="Field" caption="arun@example.test" className="bg-[var(--rm-surface-inset,#f7f8fa)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[10px] shrink-0 w-full" data-node-id="35:648" data-name="Input">
                      <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="35:649">
                        arun@example.test
                      </Copy>
                    </Region>
                  </Region>
                  <Region caption="Password ••••••••••••" className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="35:650" data-name="Field">
                    <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-text-primary,#17211b)] w-full" data-node-id="35:651">
                      Password
                    </Copy>
                    <Region field="Field" caption="••••••••••••" className="bg-[var(--rm-surface-inset,#f7f8fa)] border border-[var(--rm-border-strong,#cbd5e1)] border-solid content-stretch flex gap-[8px] items-center min-h-[48px] overflow-clip p-[12px] relative rounded-[10px] shrink-0 w-full" data-node-id="35:652" data-name="Input">
                      <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.45] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-primary,#17211b)]" data-node-id="35:653">
                        ••••••••••••
                      </Copy>
                      <Region className="relative shrink-0 size-[18px]" data-node-id="35:654" data-name="eye">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEye} />
                      </Region>
                    </Region>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-semibold leading-[1.45] not-italic relative shrink-0 text-[13px] text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="35:656">
                    Forgot password?
                  </Copy>
                  <Region caption="Sign in" className="bg-[var(--rm-action-primary,#16a34a)] border border-[var(--rm-brand-forest,#166534)] border-solid content-stretch flex items-center justify-center min-h-[48px] overflow-clip px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="35:657" data-name="Button">
                    <Copy className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold leading-[normal] min-w-px not-italic relative text-[14px] text-[color:var(--rm-text-on-action,#052e16)] text-center" data-node-id="I35:657;17:1585">
                      Sign in
                    </Copy>
                  </Region>
                  <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="35:658">
                    Use the account provided by your administrator. Your role determines your workspace.
                  </Copy>
                </Region>
                <Copy className="[word-break:break-word] font-sans font-normal leading-[1.45] not-italic relative shrink-0 text-[12px] text-[color:var(--rm-text-secondary,#667085)] text-center w-full" data-node-id="35:659">
                  Private access · no public registration
                </Copy>
              </Region>
            </Region>
          </Region>
        </Region>
        <Region caption="Accounts are created by your property administrator. Contact your property administrator" className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[1.45] not-italic overflow-clip p-[20px] relative shrink-0 text-[12px] text-center w-full" data-node-id="35:660" data-name="Account support">
          <Copy className="relative shrink-0 text-[color:var(--rm-text-secondary,#667085)] w-full" data-node-id="35:661">
            Accounts are created by your property administrator.
          </Copy>
          <Copy className="relative shrink-0 text-[color:var(--rm-brand-forest,#166534)] w-full" data-node-id="35:662">
            Contact your property administrator
          </Copy>
        </Region>
      </Region>
    </Region>
  );
}
