import { buildGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';

export function WhatsAppFloat() {
  return (
    <a
      href={buildGeneralInquiryWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Styled by Oseh on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full border border-[#D9C2AE]/60 bg-[#30231F] px-3.5 py-3 text-[#FAF8F5] shadow-[0_12px_32px_rgba(48,35,31,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B69A70] hover:text-[#30231F] sm:right-6 sm:bottom-6 sm:px-4"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5 shrink-0 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2C8.94 3.2 3.2 8.94 3.2 16.004c0 2.256.59 4.458 1.71 6.398L3.093 28.8l6.544-1.78a12.76 12.76 0 0 0 6.367 1.7c7.064 0 12.804-5.74 12.804-12.804C28.808 8.94 23.068 3.2 16.004 3.2Zm0 23.394a10.56 10.56 0 0 1-5.388-1.474l-.386-.23-3.884 1.057 1.04-3.788-.25-.398a10.56 10.56 0 0 1-1.622-5.667c0-5.84 4.75-10.59 10.59-10.59 5.84 0 10.59 4.75 10.59 10.59 0 5.84-4.75 10.59-10.59 10.59Zm5.808-7.934c-.318-.16-1.884-.93-2.176-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.24-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.584-1.886-1.77-2.204-.186-.318-.02-.49.14-.648.144-.144.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.622-.52-.538-.716-.548-.186-.01-.398-.01-.61-.01-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654s1.14 3.078 1.3 3.29c.16.212 2.244 3.428 5.438 4.806.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.884-.77 2.15-1.514.266-.742.266-1.378.186-1.514-.08-.136-.292-.216-.61-.376Z" />
      </svg>
      <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
