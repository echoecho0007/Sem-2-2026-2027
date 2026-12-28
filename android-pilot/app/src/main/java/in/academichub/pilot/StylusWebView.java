package in.academichub.pilot;

import android.content.Context;
import android.view.MotionEvent;
import android.webkit.WebView;

/** Publishes the physical eraser state while forwarding every event to WebView. */
final class StylusWebView extends WebView {
    private boolean eraser;

    StylusWebView(Context context) {
        super(context);
    }

    private void publishEraser(boolean active) {
        if (eraser == active) return;
        eraser = active;
        evaluateJavascript("window.dispatchEvent(new CustomEvent('academic:stylus',"
                + "{detail:{eraser:" + active + "}}))", null);
    }

    private void updateStylus(MotionEvent event) {
        int action = event.getActionMasked();
        if (action == MotionEvent.ACTION_CANCEL || action == MotionEvent.ACTION_HOVER_EXIT) {
            publishEraser(false);
            return;
        }
        int tool = event.getToolType(event.getActionIndex());
        if (tool != MotionEvent.TOOL_TYPE_STYLUS && tool != MotionEvent.TOOL_TYPE_ERASER) return;

        boolean pressed = (event.getButtonState() & MotionEvent.BUTTON_STYLUS_PRIMARY) != 0;
        if (action == MotionEvent.ACTION_BUTTON_PRESS || action == MotionEvent.ACTION_BUTTON_RELEASE) {
            if (event.getActionButton() == MotionEvent.BUTTON_STYLUS_PRIMARY) {
                pressed = action == MotionEvent.ACTION_BUTTON_PRESS;
            }
        }
        publishEraser(tool == MotionEvent.TOOL_TYPE_ERASER || pressed);
    }

    @Override public boolean dispatchTouchEvent(MotionEvent event) {
        updateStylus(event);
        return super.dispatchTouchEvent(event);
    }

    @Override public boolean dispatchHoverEvent(MotionEvent event) {
        updateStylus(event);
        return super.dispatchHoverEvent(event);
    }

    @Override public boolean dispatchGenericMotionEvent(MotionEvent event) {
        updateStylus(event);
        return super.dispatchGenericMotionEvent(event);
    }

    @Override public void onWindowFocusChanged(boolean hasWindowFocus) {
        if (!hasWindowFocus) publishEraser(false);
        super.onWindowFocusChanged(hasWindowFocus);
    }
}
