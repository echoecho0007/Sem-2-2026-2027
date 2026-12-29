package in.academichub.pilot;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import java.util.Map;

public final class AccessMessagingService extends FirebaseMessagingService {
    private static final String CHANNEL = "academic-access";

    @Override public void onMessageReceived(RemoteMessage message) {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        Map<String,String> data = message.getData();
        boolean admin = "access-management".equals(data.get("screen"));
        if (admin != BuildConfig.HUB_EDITION.equals("master")) return;
        String uid = data.getOrDefault("requestUid", "");
        if (admin && !uid.matches("[A-Za-z0-9:_-]{1,128}")) return;
        NotificationManager manager = getSystemService(NotificationManager.class);
        manager.createNotificationChannel(new NotificationChannel(CHANNEL, "Access requests", NotificationManager.IMPORTANCE_DEFAULT));
        int id = admin ? uid.hashCode() : 100;
        String display = data.getOrDefault("name", "");
        String detail = admin ? display + " has requested full access to Academic Hub."
                : "Your access status is " + data.getOrDefault("status", "updated") + ".";
        Notification.Builder notification = new Notification.Builder(this, CHANNEL)
                .setSmallIcon(android.R.drawable.stat_notify_more)
                .setContentTitle(admin ? "New access request" : "Academic Hub access")
                .setContentText(detail).setStyle(new Notification.BigTextStyle().bigText(detail))
                .setVisibility(Notification.VISIBILITY_PRIVATE)
                .setAutoCancel(true)
                .setContentIntent(open(id, uid, ""));
        if (admin) {
            notification.addAction(new Notification.Action.Builder(null, "Approve", open(id ^ 101, uid, "approve")).build());
            notification.addAction(new Notification.Action.Builder(null, "Deny", open(id ^ 102, uid, "deny")).build());
        }
        manager.notify(id, notification.build());
    }

    private PendingIntent open(int request, String uid, String decision) {
        Intent intent = new Intent(this, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        intent.putExtra("academicAccess", true);
        intent.putExtra("requestUid", uid);
        intent.putExtra("requestDecision", decision);
        return PendingIntent.getActivity(this, request, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
