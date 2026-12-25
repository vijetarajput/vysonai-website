import { useEffect } from 'react';

const WIDGET_SRC =
  'https://readdy.ai/api/public/assistant/widget?projectId=9c5df049-fb1e-4fd5-b490-3ab89a244525';

/**
 * Mounts the built-in chat widget (bottom-right) once for the whole app.
 *
 * The widget is loaded from inside the app bundle rather than from the page
 * shell, so it is always present on every page and is not affected by how the
 * published HTML is processed.
 */
export default function AgentWidget() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.querySelector('script[data-vyson-agent="1"]')) return;

    const script = document.createElement('script');
    script.src = WIDGET_SRC;
    script.defer = true;
    script.setAttribute('data-vyson-agent', '1');
    script.setAttribute('mode', 'hybrid');
    script.setAttribute('voice-show-transcript', 'true');
    script.setAttribute('theme', 'light');
    script.setAttribute('size', 'compact');
    script.setAttribute('position', 'bottom-right');
    script.setAttribute('accent-color', '#2563EB');
    script.setAttribute('button-base-color', '#2563EB');
    script.setAttribute('button-accent-color', '#FFFFFF');
    script.setAttribute('main-label', 'Talk with VYSON AI');
    script.setAttribute('start-button-text', 'Start');
    script.setAttribute('end-button-text', 'End Call');
    script.setAttribute(
      'empty-chat-message',
      "Hi, I'm the VYSON AI assistant. Ask me about our websites, CRM & ERP systems or business automation — or say 'book an audit' and I'll help you get started.",
    );
    script.setAttribute(
      'empty-voice-message',
      "Tap Start and speak — I can answer questions about VYSON AI's services and help you arrange an audit call.",
    );

    document.body.appendChild(script);
  }, []);

  return null;
}