package in.academichub.pilot;

import android.content.Context;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import org.json.JSONArray;
import org.json.JSONObject;

/** Use native contact samples for ink, while WebView continues to handle navigation and fingers. */
final class StylusWebView extends WebView {
    private static final int BARREL = MotionEvent.BUTTON_STYLUS_PRIMARY
            | MotionEvent.BUTTON_STYLUS_SECONDARY | MotionEvent.BUTTON_SECONDARY;
    private int contact = -1;
    private int motionButtons;
    private int explicitButtons;
    private int stylusKeys;
    private String device = "";

    StylusWebView(Context context) {
        super(context);
        addJavascriptInterface(new StylusBridge(), "AcademicStylus");
    }

    static final class StylusBridge {
        @JavascriptInterface public boolean nativeContactEvents() { return true; }
    }

    private boolean isStylus(MotionEvent event, int index) {
        int tool = event.getToolType(index);
        return tool == MotionEvent.TOOL_TYPE_STYLUS || tool == MotionEvent.TOOL_TYPE_ERASER;
    }

    private void publish(String phase, int pointer, MotionEvent event, int index) {
        JSONArray samples = new JSONArray();
        float density = getResources().getDisplayMetrics().density;
        int tool = index >= 0 ? event.getToolType(index) : MotionEvent.TOOL_TYPE_UNKNOWN;
        if (index >= 0) {
            if (event.getDevice() != null) device = event.getDevice().getName();
            if ("move".equals(phase)) for (int i = 0; i < event.getHistorySize(); i++) {
                samples.put(sample(event.getHistoricalX(index, i) / density,
                        event.getHistoricalY(index, i) / density, event.getHistoricalPressure(index, i)));
            }
            samples.put(sample(event.getX(index) / density, event.getY(index) / density, event.getPressure(index)));
        }
        boolean eraser = tool == MotionEvent.TOOL_TYPE_ERASER || ((motionButtons | explicitButtons) & BARREL) != 0 || stylusKeys != 0;
        evaluateJavascript("window.dispatchEvent(new CustomEvent('academic:stylus-contact',{detail:{"
                + "phase:" + JSONObject.quote(phase) + ",pointer:" + pointer + ",samples:" + samples
                + ",eraser:" + eraser + ",buttons:" + motionButtons + ",keys:" + stylusKeys + ",tool:" + tool
                + ",device:" + JSONObject.quote(device) + "}}))", null);
    }

    private JSONArray sample(float x, float y, float pressure) {
        return new JSONArray().put((Object) x).put((Object) y).put((Object) pressure);
    }

    @Override public boolean dispatchTouchEvent(MotionEvent event) {
        int action = event.getActionMasked();
        int index = event.getActionIndex();
        if (action == MotionEvent.ACTION_CANCEL && contact != -1) {
            publish("cancel", contact, null, -1);
            contact = -1;
            motionButtons = explicitButtons = 0;
        } else if ((action == MotionEvent.ACTION_DOWN || action == MotionEvent.ACTION_POINTER_DOWN)
                && isStylus(event, index)) {
            contact = event.getPointerId(index);
            motionButtons = event.getButtonState();
            publish("down", contact, event, index);
        } else if (action == MotionEvent.ACTION_MOVE && contact != -1) {
            index = event.findPointerIndex(contact);
            if (index >= 0) {
                motionButtons = event.getButtonState();
                publish("move", contact, event, index);
            }
        } else if ((action == MotionEvent.ACTION_UP || action == MotionEvent.ACTION_POINTER_UP)
                && event.getPointerId(index) == contact) {
            boolean canceled = (event.getFlags() & MotionEvent.FLAG_CANCELED) != 0;
            publish(canceled ? "cancel" : "up", contact, event, index);
            contact = -1;
        }
        return super.dispatchTouchEvent(event);
    }

    @Override public boolean dispatchHoverEvent(MotionEvent event) {
        if (contact == -1 && event.getPointerCount() > 0 && isStylus(event, 0)) {
            int buttons = event.getButtonState();
            if (buttons != motionButtons) {
                motionButtons = buttons;
                publish("hover", -1, event, 0);
            }
        }
        return super.dispatchHoverEvent(event);
    }

    @Override public boolean dispatchGenericMotionEvent(MotionEvent event) {
        int action = event.getActionMasked();
        if (event.getPointerCount() > 0 && isStylus(event, 0)
                && (action == MotionEvent.ACTION_BUTTON_PRESS || action == MotionEvent.ACTION_BUTTON_RELEASE)) {
            int changed = event.getActionButton();
            if (action == MotionEvent.ACTION_BUTTON_PRESS) explicitButtons |= changed & BARREL;
            else explicitButtons &= ~changed;
            motionButtons = action == MotionEvent.ACTION_BUTTON_PRESS
                    ? event.getButtonState() | changed : event.getButtonState() & ~changed;
            int index = contact == -1 ? 0 : event.findPointerIndex(contact);
            publish("button", contact, event, index);
            if ((changed & BARREL) != 0 && contact != -1) return true;
        }
        return super.dispatchGenericMotionEvent(event);
    }

    boolean handleStylusKey(KeyEvent event) {
        int key = event.getKeyCode();
        int mask;
        if (key == KeyEvent.KEYCODE_STYLUS_BUTTON_PRIMARY) mask = 1;
        else if (key == KeyEvent.KEYCODE_STYLUS_BUTTON_SECONDARY) mask = 2;
        else return false;
        if (event.getAction() == KeyEvent.ACTION_DOWN && !event.isCanceled()) stylusKeys |= mask;
        else stylusKeys &= ~mask;
        publish("key", contact, null, -1);
        return true;
    }

    @Override public void onWindowFocusChanged(boolean hasWindowFocus) {
        if (!hasWindowFocus) {
            if (contact != -1) publish("cancel", contact, null, -1);
            contact = -1;
            motionButtons = explicitButtons = stylusKeys = 0;
        }
        super.onWindowFocusChanged(hasWindowFocus);
    }
}
