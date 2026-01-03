# NeteaseCloudMusicApi 接口文档

> 本文档包含：评论、歌词、音频、音乐分类标签相关接口
> 
> 服务地址：`http://localhost:4001`（默认端口3000，当前使用4001）
> 
> 所有接口支持通过URL参数或请求头传递 `cookie` 进行认证

---

## 目录

- [评论接口](#评论接口)
- [歌词接口](#歌词接口)
- [音频接口](#音频接口)
- [音乐分类标签接口](#音乐分类标签接口)

---

## 评论接口

### 1. 获取歌曲评论

**接口路径：** `GET /comment/music`

**说明：** 获取指定歌曲的评论列表

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 歌曲ID |
| limit | number | 否 | 返回数量，默认20 |
| offset | number | 否 | 偏移量，默认0 |
| before | number | 否 | 分页参数，取上一页最后一项的time获取下一页数据 |

**示例：**
```
GET /comment/music?id=186016&limit=20&offset=0
```

**返回数据：**
```json
{
  "code": 200,
  "total": 1000,
  "comments": [
    {
      "user": {
        "userId": 123456,
        "nickname": "用户名",
        "avatarUrl": "头像URL"
      },
      "commentId": 123456789,
      "content": "评论内容",
      "time": 1616217577564,
      "likedCount": 100,
      "liked": false
    }
  ]
}
```

---

### 2. 获取热门评论

**接口路径：** `GET /comment/hot`

**说明：** 获取热门评论

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 资源ID（歌曲/歌单/MV等） |
| type | number | 是 | 资源类型：0-歌曲，1-MV，2-歌单，3-专辑，4-电台，5-视频，6-动态 |

**示例：**
```
GET /comment/hot?id=186016&type=0
```

---

### 3. 获取新版评论

**接口路径：** `GET /comment/new`

**说明：** 获取新版评论（支持分页）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | number | 是 | 资源类型：0-歌曲，1-MV，2-歌单，3-专辑，4-电台，5-视频，6-动态 |
| id | number | 是 | 资源ID |
| sortType | number | 否 | 排序方式：1-按推荐排序，2-按热度排序，3-按时间排序，默认2 |
| cursor | number | 否 | 分页游标，取上一页返回的cursor |
| pageSize | number | 否 | 每页数量，默认20 |
| pageNo | number | 否 | 页码，默认1 |

**示例：**
```
GET /comment/new?type=0&id=1407551413&sortType=3&pageSize=20&pageNo=1
GET /comment/new?type=0&id=1407551413&sortType=3&cursor=1602072870260&pageSize=20&pageNo=2
```

---

### 4. 获取楼层评论

**接口路径：** `GET /comment/floor`

**说明：** 获取评论的回复（楼层评论）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| parentCommentId | number | 是 | 父评论ID |
| id | number | 是 | 资源ID |
| type | number | 是 | 资源类型：0-歌曲，1-MV，2-歌单，3-专辑，4-电台，5-视频，6-动态 |
| limit | number | 否 | 返回数量，默认20 |

**示例：**
```
GET /comment/floor?parentCommentId=1438569889&id=29764564&type=0
```

---

### 5. 获取歌单评论

**接口路径：** `GET /comment/playlist`

**说明：** 获取歌单评论

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 歌单ID |
| limit | number | 否 | 返回数量，默认20 |
| offset | number | 否 | 偏移量，默认0 |

**示例：**
```
GET /comment/playlist?id=705123491
```

---

### 6. 获取专辑评论

**接口路径：** `GET /comment/album`

**说明：** 获取专辑评论

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 专辑ID |
| limit | number | 否 | 返回数量，默认20 |
| offset | number | 否 | 偏移量，默认0 |

**示例：**
```
GET /comment/album?id=32311
```

---

### 7. 获取MV评论

**接口路径：** `GET /comment/mv`

**说明：** 获取MV评论

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | MV ID |
| limit | number | 否 | 返回数量，默认20 |
| offset | number | 否 | 偏移量，默认0 |

**示例：**
```
GET /comment/mv?id=5436712
```

---

### 8. 获取视频评论

**接口路径：** `GET /comment/video`

**说明：** 获取视频评论

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | string | 是 | 视频ID |
| limit | number | 否 | 返回数量，默认20 |
| offset | number | 否 | 偏移量，默认0 |

**示例：**
```
GET /comment/video?id=89ADDE33C0AAE8EC14B99F6750DB954D
```

---

### 9. 获取电台评论

**接口路径：** `GET /comment/dj`

**说明：** 获取电台评论

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 电台ID |
| limit | number | 否 | 返回数量，默认20 |
| offset | number | 否 | 偏移量，默认0 |

**示例：**
```
GET /comment/dj?id=794062371
```

---

### 10. 点赞/取消点赞评论

**接口路径：** `GET /comment/like`

**说明：** 点赞或取消点赞评论（需要登录）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 资源ID |
| cid | number | 是 | 评论ID |
| t | number | 是 | 操作类型：1-点赞，0-取消点赞 |
| type | number | 是 | 资源类型：0-歌曲，1-MV，2-歌单，3-专辑，4-电台，5-视频，6-动态 |
| threadId | string | 否 | 动态评论需要此参数 |

**示例：**
```
GET /comment/like?id=29178366&cid=12840183&t=1&type=0
GET /comment/like?type=6&cid=1419532712&threadId=A_EV_2_6559519868_32953014&t=0
```

---

### 11. 发送评论

**接口路径：** `GET /comment`

**说明：** 发送评论（需要登录）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| t | number | 是 | 操作类型：1-发送，0-删除 |
| type | number | 是 | 资源类型：0-歌曲，1-MV，2-歌单，3-专辑，4-电台，5-视频，6-动态 |
| id | number | 是 | 资源ID（type为6时使用threadId） |
| content | string | 是 | 评论内容（发送时必填） |
| commentId | number | 否 | 评论ID（删除时必填） |
| threadId | string | 否 | 动态评论需要此参数 |

**示例：**
```
# 发送评论
GET /comment?t=1&type=1&id=5436712&content=test

# 删除评论
GET /comment?t=0&type=1&id=5436712&commentId=1535550516319
```

---

### 12. 获取用户历史评论

**接口路径：** `GET /user/comment/history`

**说明：** 获取用户历史评论（需要登录）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| uid | number | 是 | 用户ID |
| limit | number | 否 | 返回数量，默认20 |
| time | number | 否 | 时间戳，用于分页 |

**示例：**
```
GET /user/comment/history?uid=32953014
GET /user/comment/history?uid=32953014&limit=1&time=1616217577564
```

---

## 歌词接口

### 1. 获取歌词

**接口路径：** `GET /lyric`

**说明：** 获取歌曲歌词

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 歌曲ID |

**示例：**
```
GET /lyric?id=33894312
```

**返回数据：**
```json
{
  "code": 200,
  "lrc": {
    "version": 1,
    "lyric": "[00:00.00]歌词内容..."
  },
  "tlyric": {
    "version": 1,
    "lyric": "[00:00.00]翻译歌词..."
  },
  "romalrc": {
    "version": 1,
    "lyric": "[00:00.00]罗马音歌词..."
  }
}
```

---

### 2. 获取逐字歌词

**接口路径：** `GET /lyric/new`

**说明：** 获取逐字歌词（新接口）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 歌曲ID |

**示例：**
```
GET /lyric/new?id=1824020871
```

**返回数据：**
```json
{
  "code": 200,
  "lrc": {
    "version": 1,
    "lyric": "[00:00.00]歌词内容..."
  },
  "yrc": {
    "version": 1,
    "lyric": "[00:00.00]逐字歌词..."
  },
  "tlyric": {
    "version": 1,
    "lyric": "[00:00.00]翻译歌词..."
  }
}
```

---

## 音频接口

### 1. 获取音乐URL（旧版）

**接口路径：** `GET /song/url`

**说明：** 获取音乐播放URL（旧版接口）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number/string | 是 | 歌曲ID，支持多个ID用逗号分隔 |
| br | number | 否 | 音质：128000, 192000, 320000, 999000（无损），默认999000 |
| realIP | string | 否 | 真实IP地址 |

**示例：**
```
GET /song/url?id=33894312
GET /song/url?id=405998841,33894312
GET /song/url?id=191254&realIP=116.25.146.177
```

**返回数据：**
```json
{
  "code": 200,
  "data": [
    {
      "id": 33894312,
      "url": "http://m10.music.126.net/.../xxx.mp3",
      "br": 320000,
      "size": 10691439,
      "md5": "a8772889f38dfcb91c04da915b301617",
      "code": 200,
      "expi": 1200,
      "type": "mp3",
      "gain": -2.0E-4,
      "fee": 0,
      "uf": null,
      "payed": 0,
      "flag": 0,
      "canExtend": false
    }
  ]
}
```

**返回字段说明：**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| url | string | 音乐播放URL |
| br | number | 比特率 |
| size | number | 文件大小（字节） |
| md5 | string | 文件MD5值 |
| expi | number | 过期时间（秒） |
| type | string | 文件类型（mp3/flac等） |
| fee | number | 是否付费：0-免费，1-付费 |
| flag | number | 标记 |

---

### 2. 获取音乐URL（新版）

**接口路径：** `GET /song/url/v1`

**说明：** 获取音乐播放URL（新版接口，支持更多音质选项）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number/string | 是 | 歌曲ID，支持多个ID用逗号分隔 |
| level | string | 否 | 音质等级：standard（标准）, higher（较高）, exhigh（极高）, lossless（无损）, hires（Hi-Res），默认exhigh |

**示例：**
```
GET /song/url/v1?id=33894312&level=exhigh
GET /song/url/v1?id=405998841,33894312&level=lossless
```

**返回数据：**
```json
{
  "code": 200,
  "data": [
    {
      "id": 33894312,
      "url": "http://m10.music.126.net/.../xxx.mp3",
      "br": 320000,
      "size": 10691439,
      "md5": "a8772889f38dfcb91c04da915b301617",
      "code": 200,
      "expi": 1200,
      "type": "mp3",
      "level": "exhigh",
      "encodeType": "mp3"
    }
  ]
}
```

---

### 3. 检查音乐是否可用

**接口路径：** `GET /check/music`

**说明：** 检查音乐是否可用（是否可以播放）

**请求参数：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 歌曲ID |
| br | number | 否 | 音质，默认999000 |

**示例：**
```
GET /check/music?id=33894312
```

**返回数据：**
```json
{
  "code": 200,
  "success": true,
  "message": "ok"
}
```

---

## 音乐分类标签接口

### 1. 获取歌单分类

**接口路径：** `GET /playlist/catlist`

**说明：** 获取所有歌单分类标签

**请求参数：** 无

**示例：**
```
GET /playlist/catlist
```

**返回数据：**
```json
{
  "code": 200,
  "all": {
    "name": "全部",
    "resourceCount": 1000000,
    "imgId": 0,
    "imgUrl": null,
    "type": 0,
    "category": 4,
    "resourceType": 0,
    "hot": false,
    "activity": false
  },
  "categories": {
    "0": "语种",
    "1": "风格",
    "2": "场景",
    "3": "情感",
    "4": "主题"
  },
  "sub": [
    {
      "name": "华语",
      "resourceCount": 1000000,
      "imgId": 0,
      "imgUrl": null,
      "type": 0,
      "category": 0,
      "resourceType": 0,
      "hot": true,
      "activity": false
    }
  ]
}
```

**返回字段说明：**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| all | object | 全部分类信息 |
| categories | object | 分类映射：0-语种，1-风格，2-场景，3-情感，4-主题 |
| sub | array | 子分类列表 |
| sub[].name | string | 分类名称 |
| sub[].category | number | 分类类型 |
| sub[].hot | boolean | 是否热门 |

---

### 2. 获取热门歌单分类

**接口路径：** `GET /playlist/hot`

**说明：** 获取热门歌单分类标签

**请求参数：** 无

**示例：**
```
GET /playlist/hot
```

**返回数据：**
```json
{
  "code": 200,
  "tags": [
    {
      "id": 1,
      "name": "流行",
      "category": 1,
      "hot": true
    }
  ]
}
```

---

## 使用示例

### Node.js 示例

```javascript
const http = require('http');

const API_HOST = 'localhost';
const API_PORT = 4001;

// 通用请求函数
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
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve({ raw: data });
        }
      });
    });
    
    req.on('error', reject);
    req.end();
  });
}

// 示例：获取歌曲评论
async function getSongComments(songId) {
  const result = await requestAPI(`/comment/music?id=${songId}&limit=20`);
  if (result.code === 200) {
    console.log('评论总数:', result.total);
    console.log('评论列表:', result.comments);
  }
  return result;
}

// 示例：获取歌词
async function getLyric(songId) {
  const result = await requestAPI(`/lyric?id=${songId}`);
  if (result.code === 200) {
    console.log('歌词:', result.lrc?.lyric);
    console.log('翻译:', result.tlyric?.lyric);
  }
  return result;
}

// 示例：获取音乐URL
async function getSongUrl(songId) {
  const result = await requestAPI(`/song/url/v1?id=${songId}&level=exhigh`);
  if (result.code === 200 && result.data && result.data.length > 0) {
    console.log('音乐URL:', result.data[0].url);
    console.log('音质:', result.data[0].br);
  }
  return result;
}

// 示例：获取歌单分类
async function getPlaylistCategories() {
  const result = await requestAPI('/playlist/catlist');
  if (result.code === 200) {
    console.log('分类:', result.categories);
    console.log('子分类:', result.sub);
  }
  return result;
}

// 使用示例
(async () => {
  const cookie = 'MUSIC_U=你的cookie值'; // 需要认证的接口才需要
  
  // 获取评论（不需要登录）
  await getSongComments(186016);
  
  // 获取歌词（不需要登录）
  await getLyric(33894312);
  
  // 获取音乐URL（不需要登录）
  await getSongUrl(33894312);
  
  // 获取分类（不需要登录）
  await getPlaylistCategories();
  
  // 点赞评论（需要登录）
  const likeResult = await requestAPI('/comment/like?id=29178366&cid=12840183&t=1&type=0', cookie);
  console.log('点赞结果:', likeResult);
})();
```

---

## 注意事项

1. **认证方式**
   - 需要登录的接口（如点赞、发送评论）需要在请求中携带 `cookie` 参数
   - Cookie可以通过URL参数传递：`?cookie=xxx`
   - 也可以通过请求头传递：`Cookie: xxx`

2. **音质说明**
   - 旧版接口使用 `br` 参数：128000, 192000, 320000, 999000
   - 新版接口使用 `level` 参数：standard, higher, exhigh, lossless, hires
   - 推荐使用新版接口 `/song/url/v1`

3. **资源类型说明**
   - 0: 歌曲
   - 1: MV
   - 2: 歌单
   - 3: 专辑
   - 4: 电台
   - 5: 视频
   - 6: 动态

4. **分页说明**
   - 旧版评论接口使用 `offset` 和 `limit`
   - 新版评论接口使用 `cursor`、`pageSize` 和 `pageNo`

5. **URL有效期**
   - 音乐URL有时效性，`expi` 字段表示过期时间（秒）
   - 建议在需要播放时再获取URL

---

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未登录或登录过期 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |

---

**文档更新时间：** 2026-01-03  
**API服务端口：** 4001  
**服务地址：** http://localhost:4001

