/**
 * NeteaseCloudMusicApi 登录和使用示例
 * 
 * 此示例展示如何：
 * 1. 使用真实账号登录获取cookie
 * 2. 使用cookie访问需要认证的接口
 */

const http = require('http');

const API_PORT = 4001;
const API_HOST = 'localhost';

/**
 * 手机号登录
 * @param {string} phone - 手机号
 * @param {string} password - 密码
 * @returns {Promise<string>} 返回cookie字符串
 */
function loginWithPhone(phone, password) {
  return new Promise((resolve, reject) => {
    const path = `/login/cellphone?phone=${encodeURIComponent(phone)}&password=${encodeURIComponent(password)}`;
    
    const options = {
      hostname: API_HOST,
      port: API_PORT,
      path: path,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          if (result.code === 200) {
            console.log('✓ 登录成功！');
            console.log('用户信息:', {
              userId: result.profile?.userId,
              nickname: result.profile?.nickname
            });
            resolve(result.cookie);
          } else {
            reject(new Error(`登录失败: ${result.message || result.msg || '未知错误'} (错误码: ${result.code})`));
          }
        } catch (e) {
          reject(new Error('解析响应失败: ' + e.message));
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
 * 使用cookie访问需要认证的接口
 * @param {string} cookie - 登录后获取的cookie
 * @param {string} apiPath - API路径
 * @returns {Promise<Object>} 返回API响应数据
 */
function requestWithCookie(cookie, apiPath) {
  return new Promise((resolve, reject) => {
    // 方式1: 通过URL参数传递cookie
    const path = `${apiPath}${apiPath.includes('?') ? '&' : '?'}cookie=${encodeURIComponent(cookie)}`;
    
    const options = {
      hostname: API_HOST,
      port: API_PORT,
      path: path,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // 方式2: 通过请求头传递cookie（如果API支持）
        // 'Cookie': cookie
      }
    };
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          resolve(result);
        } catch (e) {
          resolve({ raw: data });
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
 * 获取用户云盘数据（需要登录）
 */
function getUserCloud(cookie) {
  return requestWithCookie(cookie, '/user/cloud');
}

/**
 * 获取用户歌单（需要登录）
 */
function getUserPlaylist(cookie, uid) {
  return requestWithCookie(cookie, `/user/playlist?uid=${uid}`);
}

/**
 * 获取每日推荐歌曲（需要登录）
 */
function getDailyRecommendSongs(cookie) {
  return requestWithCookie(cookie, '/recommend/songs');
}

/**
 * 检查登录状态
 */
function checkLoginStatus(cookie) {
  return requestWithCookie(cookie, '/login/status');
}

// ========== 使用示例 ==========

async function example() {
  console.log('=== NeteaseCloudMusicApi 登录和使用示例 ===\n');
  
  // ⚠️ 注意：这里使用示例账号，实际使用时请替换为真实账号
  const phone = '你的手机号';
  const password = '你的密码';
  
  // 如果未提供真实账号，显示说明
  if (phone === '你的手机号' || password === '你的密码') {
    console.log('⚠️  请先修改代码中的手机号和密码！\n');
    console.log('使用步骤:');
    console.log('1. 修改 phone 和 password 变量为你的真实账号');
    console.log('2. 运行: node login_example.js');
    console.log('3. 登录成功后会获取cookie，然后可以使用需要认证的接口\n');
    return;
  }
  
  try {
    // 步骤1: 登录获取cookie
    console.log('步骤1: 正在登录...');
    const cookie = await loginWithPhone(phone, password);
    console.log('获取到的Cookie:', cookie.substring(0, 50) + '...\n');
    
    // 步骤2: 检查登录状态
    console.log('步骤2: 检查登录状态...');
    const status = await checkLoginStatus(cookie);
    if (status.code === 200) {
      console.log('✓ 登录状态有效\n');
    } else {
      console.log('✗ 登录状态无效:', status.message || status.msg);
    }
    
    // 步骤3: 获取用户信息（需要从登录响应中获取userId）
    // 这里假设你已经知道userId，实际应该从登录响应中获取
    // const userId = '你的用户ID';
    // console.log('步骤3: 获取用户歌单...');
    // const playlists = await getUserPlaylist(cookie, userId);
    // console.log('歌单数量:', playlists.playlist?.length || 0);
    
    // 步骤4: 获取每日推荐
    console.log('步骤4: 获取每日推荐歌曲...');
    const dailySongs = await getDailyRecommendSongs(cookie);
    if (dailySongs.code === 200) {
      console.log('✓ 获取成功，推荐歌曲数量:', dailySongs.data?.dailySongs?.length || 0);
    } else {
      console.log('✗ 获取失败:', dailySongs.message || dailySongs.msg);
    }
    
    console.log('\n=== 完成 ===');
    console.log('\n重要提示:');
    console.log('- Cookie是认证凭证，请妥善保管');
    console.log('- Cookie可能会过期，需要定期刷新');
    console.log('- 可以使用 /login/refresh 接口刷新cookie');
    
  } catch (error) {
    console.error('错误:', error.message);
    console.log('\n可能的原因:');
    console.log('1. 账号或密码错误');
    console.log('2. 网络环境被检测为风险（错误码-460）');
    console.log('3. API服务未启动（请先运行: $env:PORT=4001; npx NeteaseCloudMusicApi）');
  }
}

// 运行示例
example();

