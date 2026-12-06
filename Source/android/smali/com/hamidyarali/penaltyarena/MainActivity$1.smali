.class Lcom/hamidyarali/penaltyarena/MainActivity$1;
.super Landroid/webkit/WebViewClient;

.field final c:Landroid/content/Context;

.method constructor <init>(Landroid/content/Context;)V
    .locals 0
    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V
    iput-object p1, p0, Lcom/hamidyarali/penaltyarena/MainActivity$1;->c:Landroid/content/Context;
    return-void
.end method

.method private a(ILjava/lang/String;Ljava/io/InputStream;)Landroid/webkit/WebResourceResponse;
    .locals 7
    new-instance v0, Landroid/webkit/WebResourceResponse;
    move-object v1, p2
    const-string v2, "utf-8"
    move v3, p1
    const-string v4, "OK"
    const/4 v5, 0x0
    move-object v6, p3
    invoke-direct/range {v0 .. v6}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/util/Map;Ljava/io/InputStream;)V
    return-object v0
.end method

.method private b()Ljava/io/InputStream;
    .locals 2
    const/4 v0, 0x0
    new-array v0, v0, [B
    new-instance v1, Ljava/io/ByteArrayInputStream;
    invoke-direct {v1, v0}, Ljava/io/ByteArrayInputStream;-><init>([B)V
    return-object v1
.end method

.method private m(Ljava/lang/String;)Ljava/lang/String;
    .locals 2
    const-string v0, ".html"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n0
    const-string v0, "text/html"
    return-object v0
    :n0
    const-string v0, ".js"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n1
    const-string v0, "application/javascript"
    return-object v0
    :n1
    const-string v0, ".css"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n2
    const-string v0, "text/css"
    return-object v0
    :n2
    const-string v0, ".woff2"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n3
    const-string v0, "font/woff2"
    return-object v0
    :n3
    const-string v0, ".png"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n4
    const-string v0, "image/png"
    return-object v0
    :n4
    const-string v0, ".json"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n5
    const-string v0, "application/json"
    return-object v0
    :n5
    const-string v0, ".svg"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n6
    const-string v0, "image/svg+xml"
    return-object v0
    :n6
    const-string v0, ".ico"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n7
    const-string v0, "image/x-icon"
    return-object v0
    :n7
    const-string v0, ".txt"
    invoke-virtual {p1, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :n8
    const-string v0, "text/plain"
    return-object v0
    :n8
    const-string v0, "application/octet-stream"
    return-object v0
.end method

.method public shouldInterceptRequest(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Landroid/webkit/WebResourceResponse;
    .locals 7
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;
    move-result-object v0
    invoke-virtual {v0}, Landroid/net/Uri;->getHost()Ljava/lang/String;
    move-result-object v1
    const-string v2, "appassets.androidplatform.net"
    invoke-virtual {v2, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v1
    if-nez v1, :ok
    invoke-direct {p0}, Lcom/hamidyarali/penaltyarena/MainActivity$1;->b()Ljava/io/InputStream;
    move-result-object v1
    const/16 v2, 0x193
    const-string v3, "text/plain"
    invoke-direct {p0, v2, v3, v1}, Lcom/hamidyarali/penaltyarena/MainActivity$1;->a(ILjava/lang/String;Ljava/io/InputStream;)Landroid/webkit/WebResourceResponse;
    move-result-object v0
    return-object v0
    :ok
    invoke-virtual {v0}, Landroid/net/Uri;->getPath()Ljava/lang/String;
    move-result-object v1
    const-string v2, "/"
    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v2
    if-eqz v2, :p
    const-string v1, "/index.html"
    :p
    const/4 v2, 0x1
    invoke-virtual {v1, v2}, Ljava/lang/String;->substring(I)Ljava/lang/String;
    move-result-object v1
    new-instance v2, Ljava/lang/StringBuilder;
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V
    const-string v3, "www/"
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;
    move-result-object v2
    invoke-direct {p0, v1}, Lcom/hamidyarali/penaltyarena/MainActivity$1;->m(Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    :try_start
    iget-object v4, p0, Lcom/hamidyarali/penaltyarena/MainActivity$1;->c:Landroid/content/Context;
    invoke-virtual {v4}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;
    move-result-object v4
    invoke-virtual {v4, v2}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;
    move-result-object v4
    :try_end
    .catch Ljava/io/IOException; {:try_start .. :try_end} :err
    const/16 v5, 0xc8
    invoke-direct {p0, v5, v3, v4}, Lcom/hamidyarali/penaltyarena/MainActivity$1;->a(ILjava/lang/String;Ljava/io/InputStream;)Landroid/webkit/WebResourceResponse;
    move-result-object v0
    return-object v0
    :err
    invoke-direct {p0}, Lcom/hamidyarali/penaltyarena/MainActivity$1;->b()Ljava/io/InputStream;
    move-result-object v4
    const/16 v5, 0x194
    invoke-direct {p0, v5, v3, v4}, Lcom/hamidyarali/penaltyarena/MainActivity$1;->a(ILjava/lang/String;Ljava/io/InputStream;)Landroid/webkit/WebResourceResponse;
    move-result-object v0
    return-object v0
.end method
