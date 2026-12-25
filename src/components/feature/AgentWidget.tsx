import { Suspense, lazy, useState } from 'react';

const ChatPanel = lazy(() => import('./ChatPanel'));

/**
 * The chat button at the bottom right of every page. The chat itself is only
 * downloaded once a visitor opens it, and stays mounted so a conversation or a
 * voice call goes on when the window is closed or the page changes.
 */
export default function AgentWidget() {
  const [opened, setOpened] = useState(false);
  const [visible, setVisible] = useState(false);
  const [onCall, setOnCall] = useState(false);

  return (
    <>
      {!visible && (
        <button
          type="button"
          onClick={() => {
            setOpened(true);
            setVisible(true);
          }}
          className="fixed bottom-6 right-6 z-[9999] inline-flex h-12 items-center gap-3 rounded-2xl bg-blue-600 px-4 text-[14px] font-medium text-white shadow-xl transition hover:bg-blue-500 cursor-pointer"
        >
          <i className="ri-customer-service-2-line text-xl leading-none" aria-hidden="true"></i>
          {onCall ? 'Call is on' : 'Talk with Us'}
        </button>
      )}
      {opened && (
        <Suspense fallback={null}>
          <ChatPanel visible={visible} onClose={() => setVisible(false)} onCallChange={setOnCall} />
        </Suspense>
      )}
    </>
  );
}
