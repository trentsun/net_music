/**
 * 测试API接口：评论、歌词、音频、音乐分类标签
 * 在控制台输出测试过程和结果
 */

const http = require('http');

const API_HOST = 'localhost';
const API_PORT = 4001;

// 测试用的歌曲ID
const TEST_SONG_ID = 186016; // 示例歌曲ID
const TEST_SONG_ID_2 = 33894312; // 另一个示例歌曲ID
const TEST_PLAYLIST_ID = 705123491; // 示例歌单ID

/**
 * 通用API请求函数
 */
function requestAPI(path, cookie = null) {
  return new Promise((resolve, reject) => {
    let url = path;
    if (cookie) {
      url += (path.includes('?') ? '&' : '?') + `cookie=${encodeURIComponent(cookie)}`;
    }
    
    const options = {
      hostname: API_HOST,
      port: API_PORT,
      path: url,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    console.log(`  [请求] ${options.method} http://${API_HOST}:${API_PORT}${url}`);
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          resolve({ 
            status: res.statusCode, 
            data: result,
            headers: res.headers
          });
        } catch (e) {
          resolve({ 
            status: res.statusCode, 
            data: { raw: data },
            parseError: e.message
          });
        }
      });
    });
    
    req.on('error', (err) => {
      reject(err);
    });
    
    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('请求超时'));
    });
    
    req.end();
  });
}

/**
 * 格式化输出JSON
 */
function formatJSON(obj, maxLength = 500) {
  const str = JSON.stringify(obj, null, 2);
  if (str.length > maxLength) {
    return str.substring(0, maxLength) + '\n... (内容已截断)';
  }
  return str;
}

/**
 * 测试评论接口
 */
async function testCommentInterfaces() {
  console.log('\n' + '='.repeat(80));
  console.log('📝 测试评论接口');
  console.log('='.repeat(80));
  
  // 1. 获取歌曲评论
  console.log('\n【测试1】获取歌曲评论');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/comment/music?id=${TEST_SONG_ID}&limit=5`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功 - 评论总数: ${result.data.total || 0}`);
      if (result.data.comments && result.data.comments.length > 0) {
        console.log(`  ✓ 返回评论数: ${result.data.comments.length}`);
        console.log(`  [第一条评论]`);
        const firstComment = result.data.comments[0];
        console.log(`    用户: ${firstComment.user?.nickname || '未知'}`);
        console.log(`    内容: ${(firstComment.content || '').substring(0, 50)}...`);
        console.log(`    点赞数: ${firstComment.likedCount || 0}`);
      }
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code}, 消息: ${result.data.message || result.data.msg}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
  
  // 2. 获取热门评论
  console.log('\n【测试2】获取热门评论');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/comment/hot?id=${TEST_SONG_ID}&type=0`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功`);
      if (result.data.hotComments && result.data.hotComments.length > 0) {
        console.log(`  ✓ 热门评论数: ${result.data.hotComments.length}`);
        console.log(`  [第一条热门评论]`);
        const firstHot = result.data.hotComments[0];
        console.log(`    用户: ${firstHot.user?.nickname || '未知'}`);
        console.log(`    内容: ${(firstHot.content || '').substring(0, 50)}...`);
        console.log(`    点赞数: ${firstHot.likedCount || 0}`);
      }
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data, 800));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
  
  // 3. 获取新版评论
  console.log('\n【测试3】获取新版评论');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/comment/new?type=0&id=${TEST_SONG_ID}&sortType=3&pageSize=5&pageNo=1`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功`);
      if (result.data.data && result.data.data.comments) {
        console.log(`  ✓ 评论数: ${result.data.data.comments.length}`);
        console.log(`  ✓ 游标: ${result.data.data.cursor || '无'}`);
      }
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data, 800));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
  
  // 4. 获取歌单评论
  console.log('\n【测试4】获取歌单评论');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/comment/playlist?id=${TEST_PLAYLIST_ID}&limit=5`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功 - 评论总数: ${result.data.total || 0}`);
      if (result.data.comments && result.data.comments.length > 0) {
        console.log(`  ✓ 返回评论数: ${result.data.comments.length}`);
      }
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data, 800));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
}

/**
 * 测试歌词接口
 */
async function testLyricInterfaces() {
  console.log('\n' + '='.repeat(80));
  console.log('🎵 测试歌词接口');
  console.log('='.repeat(80));
  
  // 1. 获取歌词
  console.log('\n【测试1】获取歌词');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/lyric?id=${TEST_SONG_ID_2}`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功`);
      if (result.data.lrc && result.data.lrc.lyric) {
        const lyricLines = result.data.lrc.lyric.split('\n').slice(0, 5);
        console.log(`  ✓ 歌词前5行:`);
        lyricLines.forEach(line => console.log(`    ${line}`));
      }
      if (result.data.tlyric && result.data.tlyric.lyric) {
        console.log(`  ✓ 包含翻译歌词`);
      }
      if (result.data.romalrc && result.data.romalrc.lyric) {
        console.log(`  ✓ 包含罗马音歌词`);
      }
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data, 1000));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
  
  // 2. 获取逐字歌词
  console.log('\n【测试2】获取逐字歌词（新版）');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/lyric/new?id=${TEST_SONG_ID_2}`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功`);
      if (result.data.lrc && result.data.lrc.lyric) {
        console.log(`  ✓ 包含普通歌词`);
      }
      if (result.data.yrc && result.data.yrc.lyric) {
        console.log(`  ✓ 包含逐字歌词`);
        const yrcLines = result.data.yrc.lyric.split('\n').slice(0, 3);
        console.log(`  [逐字歌词前3行]`);
        yrcLines.forEach(line => console.log(`    ${line}`));
      }
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data, 1000));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
}

/**
 * 测试音频接口
 */
async function testAudioInterfaces() {
  console.log('\n' + '='.repeat(80));
  console.log('🎶 测试音频接口');
  console.log('='.repeat(80));
  
  // 1. 获取音乐URL（旧版）
  console.log('\n【测试1】获取音乐URL（旧版接口）');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/song/url?id=${TEST_SONG_ID_2}`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200 && result.data.data && result.data.data.length > 0) {
      const song = result.data.data[0];
      console.log(`  ✓ 成功`);
      console.log(`  ✓ 歌曲ID: ${song.id}`);
      console.log(`  ✓ 播放URL: ${song.url ? song.url.substring(0, 80) + '...' : '无'}`);
      console.log(`  ✓ 比特率: ${song.br || 0} bps`);
      console.log(`  ✓ 文件大小: ${song.size ? (song.size / 1024 / 1024).toFixed(2) + ' MB' : '未知'}`);
      console.log(`  ✓ 文件类型: ${song.type || '未知'}`);
      console.log(`  ✓ 过期时间: ${song.expi || 0} 秒`);
      console.log(`  ✓ 是否付费: ${song.fee === 0 ? '免费' : '付费'}`);
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code || '未知'}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
  
  // 2. 获取音乐URL（新版）
  console.log('\n【测试2】获取音乐URL（新版接口 - 推荐）');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/song/url/v1?id=${TEST_SONG_ID_2}&level=exhigh`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200 && result.data.data && result.data.data.length > 0) {
      const song = result.data.data[0];
      console.log(`  ✓ 成功`);
      console.log(`  ✓ 歌曲ID: ${song.id}`);
      console.log(`  ✓ 播放URL: ${song.url ? song.url.substring(0, 80) + '...' : '无'}`);
      console.log(`  ✓ 音质等级: ${song.level || '未知'}`);
      console.log(`  ✓ 比特率: ${song.br || 0} bps`);
      console.log(`  ✓ 文件大小: ${song.size ? (song.size / 1024 / 1024).toFixed(2) + ' MB' : '未知'}`);
      console.log(`  ✓ 编码类型: ${song.encodeType || song.type || '未知'}`);
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code || '未知'}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
  
  // 3. 获取多个歌曲URL
  console.log('\n【测试3】批量获取音乐URL（多个歌曲）');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const ids = `${TEST_SONG_ID_2},${TEST_SONG_ID}`;
    const result = await requestAPI(`/song/url/v1?id=${ids}&level=exhigh`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200 && result.data.data) {
      console.log(`  ✓ 成功`);
      console.log(`  ✓ 返回歌曲数: ${result.data.data.length}`);
      result.data.data.forEach((song, index) => {
        console.log(`  [歌曲${index + 1}]`);
        console.log(`    ID: ${song.id}`);
        console.log(`    URL: ${song.url ? song.url.substring(0, 60) + '...' : '无'}`);
        console.log(`    音质: ${song.level || '未知'}`);
      });
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data, 1000));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code || '未知'}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
  
  // 4. 检查音乐是否可用
  console.log('\n【测试4】检查音乐是否可用');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI(`/check/music?id=${TEST_SONG_ID_2}`);
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功`);
      console.log(`  ✓ 是否可用: ${result.data.success ? '是' : '否'}`);
      console.log(`  ✓ 消息: ${result.data.message || '无'}`);
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code || '未知'}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
}

/**
 * 测试音乐分类标签接口
 */
async function testCategoryInterfaces() {
  console.log('\n' + '='.repeat(80));
  console.log('🏷️  测试音乐分类标签接口');
  console.log('='.repeat(80));
  
  // 1. 获取歌单分类
  console.log('\n【测试1】获取歌单分类');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI('/playlist/catlist');
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功`);
      if (result.data.all) {
        console.log(`  ✓ 全部分类: ${result.data.all.name}`);
        console.log(`  ✓ 资源数量: ${result.data.all.resourceCount || 0}`);
      }
      if (result.data.categories) {
        console.log(`  ✓ 分类类型:`);
        Object.entries(result.data.categories).forEach(([key, value]) => {
          console.log(`    ${key}: ${value}`);
        });
      }
      if (result.data.sub && result.data.sub.length > 0) {
        console.log(`  ✓ 子分类数量: ${result.data.sub.length}`);
        console.log(`  [前5个子分类]`);
        result.data.sub.slice(0, 5).forEach((cat, index) => {
          console.log(`    ${index + 1}. ${cat.name} (类型: ${cat.category}, 热门: ${cat.hot ? '是' : '否'})`);
        });
      }
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data, 1500));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code || '未知'}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
  
  // 2. 获取热门歌单分类
  console.log('\n【测试2】获取热门歌单分类');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI('/playlist/hot');
    console.log(`  [状态码] ${result.status}`);
    if (result.data.code === 200) {
      console.log(`  ✓ 成功`);
      if (result.data.tags && result.data.tags.length > 0) {
        console.log(`  ✓ 热门分类数: ${result.data.tags.length}`);
        console.log(`  [前5个热门分类]`);
        result.data.tags.slice(0, 5).forEach((tag, index) => {
          console.log(`    ${index + 1}. ${tag.name} (ID: ${tag.id}, 类型: ${tag.category})`);
        });
      }
      console.log(`  [完整响应]`);
      console.log(formatJSON(result.data, 1000));
    } else {
      console.log(`  ✗ 失败 - 错误码: ${result.data.code || '未知'}`);
      console.log(`  [响应] ${formatJSON(result.data)}`);
    }
  } catch (error) {
    console.log(`  ✗ 请求失败: ${error.message}`);
  }
}

/**
 * 主测试函数
 */
async function runAllTests() {
  console.log('\n' + '='.repeat(80));
  console.log('🚀 开始测试 NeteaseCloudMusicApi 接口');
  console.log('='.repeat(80));
  console.log(`服务地址: http://${API_HOST}:${API_PORT}`);
  console.log(`测试时间: ${new Date().toLocaleString()}`);
  
  // 先检查服务是否可用
  console.log('\n【预检查】检查API服务是否可用');
  console.log('─────────────────────────────────────────────────────────────');
  try {
    const result = await requestAPI('/');
    console.log(`  [状态码] ${result.status}`);
    if (result.status === 200) {
      console.log(`  ✓ API服务运行正常\n`);
    } else {
      console.log(`  ⚠ API服务响应异常，但继续测试\n`);
    }
  } catch (error) {
    console.log(`  ✗ 无法连接到API服务: ${error.message}`);
    console.log(`  请确保服务已启动: $env:PORT=4001; npx NeteaseCloudMusicApi\n`);
    return;
  }
  
  // 运行所有测试
  try {
    await testCommentInterfaces();
    await testLyricInterfaces();
    await testAudioInterfaces();
    await testCategoryInterfaces();
    
    console.log('\n' + '='.repeat(80));
    console.log('✅ 所有测试完成');
    console.log('='.repeat(80));
    console.log(`完成时间: ${new Date().toLocaleString()}`);
  } catch (error) {
    console.error('\n❌ 测试过程中发生错误:', error);
  }
}

// 运行测试
runAllTests().catch(console.error);

