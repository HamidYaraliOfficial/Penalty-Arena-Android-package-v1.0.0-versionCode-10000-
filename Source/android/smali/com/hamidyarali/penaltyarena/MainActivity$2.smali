.class Lcom/hamidyarali/penaltyarena/MainActivity$2;
.super Ljava/lang/Object;
.implements Landroid/webkit/ValueCallback;

.field final a:Landroid/app/Activity;

.method constructor <init>(Landroid/app/Activity;)V
    .locals 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lcom/hamidyarali/penaltyarena/MainActivity$2;->a:Landroid/app/Activity;
    return-void
.end method

.method public onReceiveValue(Ljava/lang/Object;)V
    .locals 2
    check-cast p1, Ljava/lang/String;
    const-string v0, "\"exit\""
    invoke-virtual {v0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v1
    if-eqz v1, :done
    iget-object v1, p0, Lcom/hamidyarali/penaltyarena/MainActivity$2;->a:Landroid/app/Activity;
    invoke-virtual {v1}, Landroid/app/Activity;->finish()V
    :done
    return-void
.end method
