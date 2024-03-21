import chalk from 'chalk';

declare global {
    interface Console {
        image(url: string, scale?: number, link?: string): void;
    }
}

// 通过 setTimeout + bind 异步打印，隐藏控制台右侧的来源「文件:行号」
const log = (...args: Parameters<typeof console.log>) =>
    setTimeout(console.log.bind(console, ...args))

// 实现 console.image 函数【注意，url如果是网络图片必须开启了跨域访问才能打印】
console.image = (url: string, scale: number = 1, link?: string) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
        const c = document.createElement('canvas')
        const ctx = c.getContext('2d')
        if (ctx) {
            c.width = img.width
            c.height = img.height
            ctx.fillStyle = "transparent";
            ctx.fillRect(0, 0, c.width, c.height);
            ctx.drawImage(img, 0, 0)
            const dataUri = c.toDataURL('image/png')
            log(`%c sup?`,
                `
          font-size: 1px;
          padding: ${Math.floor((img.height * scale) / 2)}px ${Math.floor((img.width * scale) / 2)}px;
          background-image: url(${dataUri});
          background-repeat: no-repeat;
          background-size: ${img.width * scale}px ${img.height * scale}px;
          color: transparent;
        `
            )
        }
        if (link) log(link)
    }
    img.src = url
}

const BrandColor = '#22863A';

export default function (lang: string = 'en-US') {

    log(chalk.hex(BrandColor).bold(`仅限于魔术师和魔术爱好者学习参考使用\nExpert at the Card Table by S.W. Erdnase\nCOPYRIGHT, 1902, BY S.W. ERDNASE`));
    log(chalk.hex(BrandColor).bold(`
 ______      _____                           _                            
|  ____|    / ____|        /\\               | |                           
| |__      | (___         /  \\    _ __    __| | _ __   ___ __      __ ___ 
|  __|      \\___ \\       / /\\ \\  | '_ \\  / _\` || '__| / _ \\\\ \\ /\\ / // __|
| |____  _  ____) | _   / ____ \\ | | | || (_| || |   |  __/ \\ V  V / \\__ \\
|______|(_)|_____/ (_) /_/    \\_\\|_| |_| \\__,_||_|    \\___|  \\_/\\_/  |___/
    `));

    if (lang.startsWith('zh')) {
        console.image('/appreciate.png', .36);
        console.image('/wechat/qrcode.png', .4);
    } else {
        console.image('/kofi6.webp', .8, 'https://ko-fi.com/noob_coder');
        console.image('/paypal-donate-button.avif', .8, 'https://paypal.me/runoobcoder');
    }
}
