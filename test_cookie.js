/**
 * 测试提供的Cookie是否有效
 * 使用真实的MUSIC_U cookie测试需要认证的接口
 */

const http = require('http');

const API_PORT = 4001;
const API_HOST = 'localhost';

// 用户提供的cookie
const MUSIC_U = '0054ED9AA2B188BB600631EAC632CE449CED2788E571D66774AD814EF658F7C166FF5BCE5CC569CD247F7CBDFD8AC4177247677335F758579B55F4F48801A029627F2B59C00238BFEB0EFE998E9B0C5345BC7DC3B11F98D399056D9CB3425E4E40DEA866E47FEF2C377F937969C8801DC78D3ACB155489837203FA51E1EE551A4F84ED1CD514F18E52E8C897EFBD35BE62C8B117791B9AC7373239E2B6025DD929D0492F42157AC04CD86D2531F6ECD713F2E61064331D9BF183921CD4ADC131178C5A6AE3B41D79FFFC2A5F171DBECCCA9F0E77C476A97A6051D04CE09497B2B635186BD0BE6EE304FD7045940A648FBEB1EC508EB8DB5481EEF7B9E8D9691C7412CDFD9C220AC7BC9B3C867BDB7AD4A53298FCD18743AC8EDF4A60E04787452AA1D340EEE77D1D5B39719F7C2E251A5FD1597F57669A4889D2B60770B88970B951B6776AA5B736D836116D42CC618B05D616C43583A21251F9E07647B9D1CC4A75FE69C4278429C906953A164D89CEA9A805BA8CE2AD624285B74AF80910ACD7F43B2435D6B787105D7DEF496A07B2004AECC79575D64CC150CA381B9D7882CA';

// 构建完整的cookie字符串（通常还需要其他cookie值，但MUSIC_U是最重要的）
const cookie = `MUSIC_U=${MUSIC_U}`;

/**
 * 使用cookie访问API接口
 */
function requestWithCookie(apiPath, cookieValue) {
  return new Promise((resolve, reject) => {
    // 通过URL参数传递cookie
    const path = `${apiPath}${apiPath.includes('?') ? '&' : '?'}cookie=${encodeURIComponent(cookieValue)}`;
    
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
          resolve({ status: res.statusCode, data: result });
        } catch (e) {
          resolve({ status: res.statusCode, data: { raw: data } });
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
 * 测试登录状态
 */
async function testLoginStatus() {
  console.log('测试1: 检查登录状态...');
  try {
    const result = await requestWithCookie('/login/status', cookie);
    // 检查响应结构
    if (result.data && typeof result.data === 'object') {
      if (result.data.code === 200 || result.data.account) {
        console.log('✓ Cookie有效！用户已登录');
        if (result.data.profile) {
          console.log('  用户ID:', result.data.profile.userId);
          console.log('  昵称:', result.data.profile.nickname);
          console.log('  头像:', result.data.profile.avatarUrl);
          return result.data.profile.userId;
        } else if (result.data.account) {
          console.log('  账号ID:', result.data.account.id);
          return result.data.account.id;
        }
      } else {
        console.log('⚠ Cookie可能部分有效（登录状态接口返回异常）');
        console.log('  响应数据:', JSON.stringify(result.data).substring(0, 200));
        // 即使登录状态接口失败，也尝试从其他接口获取用户ID
        return 'unknown';
      }
    } else {
      console.log('⚠ 登录状态接口响应格式异常');
      console.log('  响应:', JSON.stringify(result).substring(0, 200));
      return 'unknown';
    }
  } catch (error) {
    console.log('✗ 请求失败:', error.message);
    return 'unknown';
  }
}

/**
 * 获取账号信息（不需要用户ID）
 */
async function testAccountInfo() {
  console.log('\n测试2: 获取账号信息...');
  try {
    const result = await requestWithCookie('/user/account', cookie);
    if (result.data.code === 200) {
      console.log('✓ 获取账号信息成功');
      if (result.data.profile) {
        console.log('  用户ID:', result.data.profile.userId);
        console.log('  昵称:', result.data.profile.nickname);
        console.log('  头像:', result.data.profile.avatarUrl);
        return result.data.profile.userId;
      }
      return null;
    } else {
      console.log('✗ 获取失败');
      console.log('  错误码:', result.data.code);
      console.log('  错误消息:', result.data.message || result.data.msg);
      return null;
    }
  } catch (error) {
    console.log('✗ 请求失败:', error.message);
    return null;
  }
}

/**
 * 获取用户详情
 */
async function testUserDetail(userId) {
  if (!userId || userId === 'unknown') {
    console.log('\n跳过测试3: 需要有效的用户ID');
    return;
  }
  
  console.log('\n测试3: 获取用户详情...');
  try {
    const result = await requestWithCookie(`/user/detail?uid=${userId}`, cookie);
    if (result.data.code === 200) {
      console.log('✓ 获取用户详情成功');
      if (result.data.profile) {
        console.log('  昵称:', result.data.profile.nickname);
        console.log('  签名:', result.data.profile.signature || '无');
        console.log('  关注数:', result.data.profile.follows);
        console.log('  粉丝数:', result.data.profile.followeds);
      }
    } else {
      console.log('✗ 获取失败');
      console.log('  错误码:', result.data.code);
      console.log('  错误消息:', result.data.message || result.data.msg);
    }
  } catch (error) {
    console.log('✗ 请求失败:', error.message);
  }
}

/**
 * 获取用户歌单
 */
async function testUserPlaylist(userId) {
  if (!userId || userId === 'unknown') {
    console.log('\n跳过测试4: 需要有效的用户ID');
    return;
  }
  
  console.log('\n测试4: 获取用户歌单...');
  try {
    const result = await requestWithCookie(`/user/playlist?uid=${userId}`, cookie);
    if (result.data.code === 200) {
      console.log('✓ 获取用户歌单成功');
      const playlists = result.data.playlist || [];
      console.log('  歌单数量:', playlists.length);
      if (playlists.length > 0) {
        console.log('  前3个歌单:');
        playlists.slice(0, 3).forEach((list, index) => {
          console.log(`    ${index + 1}. ${list.name} (${list.trackCount}首)`);
        });
      }
    } else {
      console.log('✗ 获取失败');
      console.log('  错误码:', result.data.code);
      console.log('  错误消息:', result.data.message || result.data.msg);
    }
  } catch (error) {
    console.log('✗ 请求失败:', error.message);
  }
}

/**
 * 获取每日推荐歌曲
 */
async function testDailyRecommend() {
  console.log('\n测试5: 获取每日推荐歌曲...');
  try {
    const result = await requestWithCookie('/recommend/songs', cookie);
    if (result.data.code === 200) {
      console.log('✓ 获取每日推荐成功');
      const songs = result.data.data?.dailySongs || [];
      console.log('  推荐歌曲数量:', songs.length);
      if (songs.length > 0) {
        console.log('  前3首推荐:');
        songs.slice(0, 3).forEach((song, index) => {
          console.log(`    ${index + 1}. ${song.name} - ${song.ar?.map(a => a.name).join(', ') || '未知'}`);
        });
      }
    } else {
      console.log('✗ 获取失败');
      console.log('  错误码:', result.data.code);
      console.log('  错误消息:', result.data.message || result.data.msg);
    }
  } catch (error) {
    console.log('✗ 请求失败:', error.message);
  }
}

/**
 * 获取用户云盘
 */
async function testUserCloud() {
  console.log('\n测试6: 获取用户云盘...');
  try {
    const result = await requestWithCookie('/user/cloud', cookie);
    if (result.data.code === 200) {
      console.log('✓ 获取云盘数据成功');
      const data = result.data.data || [];
      console.log('  云盘文件数量:', data.length);
    } else {
      console.log('✗ 获取失败');
      console.log('  错误码:', result.data.code);
      console.log('  错误消息:', result.data.message || result.data.msg);
    }
  } catch (error) {
    console.log('✗ 请求失败:', error.message);
  }
}

// 主测试函数
async function runTests() {
  console.log('=== Cookie验证和测试 ===\n');
  console.log('使用的Cookie:', cookie.substring(0, 50) + '...\n');
  
  // 测试1: 检查登录状态
  let userId = await testLoginStatus();
  
  // 测试2: 获取账号信息（尝试获取用户ID）
  const accountUserId = await testAccountInfo();
  if (accountUserId && (!userId || userId === 'unknown')) {
    userId = accountUserId;
  }
  
  // 测试3: 获取用户详情
  await testUserDetail(userId);
  
  // 测试4: 获取用户歌单
  await testUserPlaylist(userId);
  
  // 测试5: 获取每日推荐
  await testDailyRecommend();
  
  // 测试6: 获取用户云盘
  await testUserCloud();
  
  console.log('\n=== 测试完成 ===');
  console.log('\n说明:');
  console.log('- 如果所有测试都成功，说明Cookie有效且可以正常使用');
  console.log('- 如果某些测试失败，可能是接口权限问题或Cookie部分功能受限');
  console.log('- Cookie可能会过期，如果测试失败，可能需要重新登录获取新的Cookie');
}

// 运行测试
runTests().catch(console.error);

