package in.academichub.pilot;

import android.content.Context;
import android.view.MotionEvent;
import android.view.InputDevice;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

/** Publishes the physical eraser state while forwarding every event to WebView. */
final class StylusWebView extends WebView {
    private volatile boolean eraser;
    private boolean stylusKeyHeld;
    private static final int BARREL_BUTTONS = MotionEvent.BUTTON_STYLUS_PRIMARY
            | MotionEvent.BUTTON_STYLUS_SECONDARY | MotionEvent.BUTTON_SECONDARY;

    final class StylusBridge {
        @JavascriptInterface public boolean eraserActive() {
            return eraser;
        }
    }

    StylusWebView(Context context) {
        super(context);
        addJavascriptInterface(new StylusBridge(), "AcademicStylus");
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
        boolean stylus = event.isFromSource(InputDevice.SOURCE_STYLUS);
        boolean inverted = false;
        for (int index = 0; index < event.getPointerCount(); index++) {
            int tool = event.getToolType(index);
            stylus |= tool == MotionEvent.TOOL_TYPE_STYLUS || tool == MotionEvent.TOOL_TYPE_ERASER;
            inverted |= tool == MotionEvent.TOOL_TYPE_ERASER;
        }
        if (!stylus) return;

        boolean pressed = (event.getButtonState() & BARREL_BUTTONS) != 0;
        if (action == MotionEvent.ACTION_BUTTON_PRESS || action == MotionEvent.ACTION_BUTTON_RELEASE) {
            int changed = event.getActionButton() & BARREL_BUTTONS;
            if (changed != 0) {
                pressed = action == MotionEvent.ACTION_BUTTON_PRESS
                        || (event.getButtonState() & BARREL_BUTTONS & ~changed) != 0;
            }
        }
        publishEraser(inverted || pressed || stylusKeyHeld);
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

    boolean handleStylusKey(android.view.KeyEvent event) {
        final int key = event.getKeyCode();
        if (key != android.view.KeyEvent.KEYCODE_STYLUS_BUTTON_PRIMARY
                && key != android.view.KeyEvent.KEYCODE_STYLUS_BUTTON_SECONDARY) return false;
        stylusKeyHeld = event.getAction() == android.view.KeyEvent.ACTION_DOWN && !event.isCanceled();
        publishEraser(stylusKeyHeld);
        return true;
    }

    @Override public void onWindowFocusChanged(boolean hasWindowFocus) {
        if (!hasWindowFocus) { stylusKeyHeld=false; publishEraser(false); }
        super.onWindowFocusChanged(hasWindowFocus);
    }
}
