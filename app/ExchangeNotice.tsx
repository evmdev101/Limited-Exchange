import { useEffect, useRef } from "react";

export default function ExchangeNotice() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="exchange-notice"
      aria-labelledby="exchange-notice-title"
      aria-describedby="exchange-notice-description"
    >
      <button
        className="exchange-notice-close"
        type="button"
        aria-label="Close exchange announcement"
        onClick={() => dialogRef.current?.close()}
      >
        ×
      </button>
      <span className="exchange-notice-label">EXCHANGE UPDATE</span>
      <h2 id="exchange-notice-title">Exchange on CashX</h2>
      <p id="exchange-notice-description">
        All exchange features are now available on our main CashX site.
        Please use the main site for your exchanges.
      </p>
      <a className="exchange-notice-link" href="https://evmdev101.github.io/CashX/#exchange">
        Go to CashX Exchange <span aria-hidden="true">↗</span>
      </a>
      <button className="exchange-notice-dismiss" type="button" onClick={() => dialogRef.current?.close()}>
        Stay here for now
      </button>
    </dialog>
  );
}
