const fs = require('fs');
const path = require('path');
const https = require('https');

// 字体配置JSON
const fontConfig = {
  "descriptors": [
    {
      "name": "Montserrat",
      "weight": "100",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-Thin.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "100",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-ThinItalic.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "200",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-ExtraLight.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "200",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-ExtraLightItalic.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "300",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-Light.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "300",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-LightItalic.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "400",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-Regular.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "400",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-Italic.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "500",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-Medium.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "500",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-MediumItalic.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "600",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-SemiBold.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "600",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-SemiBoldItalic.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "700",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-Bold.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "700",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-BoldItalic.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "800",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-ExtraBold.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "800",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-ExtraBoldItalic.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "900",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-Black.ttf"
    },
    {
      "name": "Montserrat",
      "weight": "900",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Montserrat/Montserrat-BlackItalic.ttf"
    },
    {
      "name": "Arial",
      "weight": "400",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Arial/arial.ttf"
    },
    {
      "name": "Arial",
      "weight": "400",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Arial/ariali.ttf"
    },
    {
      "name": "Arial",
      "weight": "700",
      "style": "normal",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Arial/arialbd.ttf"
    },
    {
      "name": "Arial",
      "weight": "700",
      "style": "italic",
      "source": "https://developer.mescius.com/activereportsjs/demos/resource/Fonts/Arial/arialbi.ttf"
    }
  ]
};

// 下载字体文件的函数
function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    // 确保目录存在
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const file = fs.createWriteStream(dest);
    
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        fs.unlink(dest, () => {}); // 清理文件
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }

      response.pipe(file);
      
      file.on('finish', () => {
        file.close(() => {
          resolve(dest);
        });
      });
      
    }).on('error', (err) => {
      fs.unlink(dest, () => {}); // 清理文件
      reject(err);
    });
  });
}

// 主函数
async function main() {
  console.log('开始下载字体文件...');
  
  const publicDir = path.resolve(__dirname, 'public', 'Fonts');
  
  let successCount = 0;
  let failedCount = 0;
  
  for (const font of fontConfig.descriptors) {
    try {
      // 从URL中提取文件路径和文件名
      const url = font.source.trim().replace(/^`|`$/g, '');
      const urlPath = new URL(url).pathname;
      const fileName = path.basename(urlPath);
      const fontDir = path.join(publicDir, path.dirname(urlPath).split('/').pop());
      const destPath = path.join(fontDir, fileName);
      
      await downloadFile(url, destPath);
      console.log(`✓ 下载成功: ${fileName}`);
      successCount++;
    } catch (error) {
      console.error(`✗ 下载失败: ${font.source}`, error.message);
      failedCount++;
    }
  }
  
  console.log('\n下载完成!');
  console.log(`成功: ${successCount}, 失败: ${failedCount}`);
}

// 执行主函数
main().catch(console.error);
