document.addEventListener('DOMContentLoaded', function() {

    const shareOverlay = document.createElement('div');
    shareOverlay.className = 'share-overlay';
    shareOverlay.innerHTML = `
        <div class="share-container">
            <h3 class="share-title">分享到</h3>
            <div class="share-platforms">
                <div class="platform-item wechat" data-platform="wechat">
                    <div class="platform-icon">微</div>
                    <div class="platform-name">微信好友</div>
                </div>
                <div class="platform-item moments" data-platform="moments">
                    <div class="platform-icon">朋</div>
                    <div class="platform-name">朋友圈</div>
                </div>
                <div class="platform-item weibo" data-platform="weibo">
                    <div class="platform-icon">微</div>
                    <div class="platform-name">微博</div>
                </div>
                <div class="platform-item qq" data-platform="qq">
                    <div class="platform-icon">Q</div>
                    <div class="platform-name">QQ好友</div>
                </div>
                <div class="platform-item qzone" data-platform="qzone">
                    <div class="platform-icon">QZ</div>
                    <div class="platform-name">QQ空间</div>
                </div>
                <div class="platform-item link" data-platform="link">
                    <div class="platform-icon">链</div>
                    <div class="platform-name">复制链接</div>
                </div>
            </div>
            <div class="share-url">
                <input type="text" value="${window.location.href}" readonly>
                <button class="copy-btn">复制</button>
            </div>
            <button class="share-close">取消</button>
        </div>
    `;
    document.body.appendChild(shareOverlay);

    const shareBtn = document.querySelector('.share-btn');
    if (shareBtn) {
        
        const newShareBtn = shareBtn.cloneNode(true);
        shareBtn.parentNode.replaceChild(newShareBtn, shareBtn);
        
        newShareBtn.addEventListener('click', function() {
            shareOverlay.classList.add('active');
        });
    }
    document.querySelector('.share-close').addEventListener('click', function() {
        shareOverlay.classList.remove('active');
    });

    // 复制链接功能
    document.querySelector('.copy-btn').addEventListener('click', function() {
        const input = document.querySelector('.share-url input');
        input.select();
        document.execCommand('copy');
        alert('链接已复制');
    });

    // 平台分享功能
    document.querySelectorAll('.platform-item').forEach(item => {
        item.addEventListener('click', function() {
            const platform = this.getAttribute('data-platform');
            const title = '清朗网络空间 - 网络谣言共治行动';
            const url = window.location.href;
            const desc = '掌握谣言识别技巧，共同维护清朗网络空间';

         
            switch(platform) {
                case 'weibo':
                   
                    const weiboUrl = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title + ' ' + desc)}`;
                    window.open(weiboUrl, '_blank', 'width=600,height=400');
                    break;
                case 'qq':
                   
                    const qqUrl = `https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}&desc=${encodeURIComponent(desc)}`;
                    window.open(qqUrl, '_blank', 'width=600,height=400');
                    break;
                case 'qzone':
                
                    const qzoneUrl = `https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(desc)}`;
                    window.open(qzoneUrl, '_blank', 'width=600,height=400');
                    break;
                case 'link':
                
                    break;
                default:
                    
                    alert('请在微信中打开页面进行分享，或使用复制链接功能');
            }
            
            shareOverlay.classList.remove('active');
        });
    });
});