// @name         甄心甄意·衣柜插件
// @namespace    http://tampermonkey.net/
// @version      0.0.0（当前脚本开发阶段，无需保留任何旧字段兼容或降级分支。）
// @description  SillyTavern 衣柜管理脚本。
// @match        */*
// @grant        none


(() => {
  'use strict';

  const WardrobeZip = (() => {
    const module = { exports: {} };
    const exports = module.exports;
/*!

JSZip v3.10.2 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/

!function(e){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).JSZip=e()}}(function(){return function s(a,o,h){function u(r,e){if(!o[r]){if(!a[r]){var t="function"==typeof require&&require;if(!e&&t)return t(r,!0);if(l)return l(r,!0);var n=new Error("Cannot find module '"+r+"'");throw n.code="MODULE_NOT_FOUND",n}var i=o[r]={exports:{}};a[r][0].call(i.exports,function(e){var t=a[r][1][e];return u(t||e)},i,i.exports,s,a,o,h)}return o[r].exports}for(var l="function"==typeof require&&require,e=0;e<h.length;e++)u(h[e]);return u}({1:[function(e,t,r){"use strict";var d=e("./utils"),c=e("./support"),p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";r.encode=function(e){for(var t,r,n,i,s,a,o,h=[],u=0,l=e.length,f=l,c="string"!==d.getTypeOf(e);u<e.length;)f=l-u,n=c?(t=e[u++],r=u<l?e[u++]:0,u<l?e[u++]:0):(t=e.charCodeAt(u++),r=u<l?e.charCodeAt(u++):0,u<l?e.charCodeAt(u++):0),i=t>>2,s=(3&t)<<4|r>>4,a=1<f?(15&r)<<2|n>>6:64,o=2<f?63&n:64,h.push(p.charAt(i)+p.charAt(s)+p.charAt(a)+p.charAt(o));return h.join("")},r.decode=function(e){var t,r,n,i,s,a,o=0,h=0,u="data:";if(e.substr(0,u.length)===u)throw new Error("Invalid base64 input, it looks like a data url.");var l,f=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(e.charAt(e.length-1)===p.charAt(64)&&f--,e.charAt(e.length-2)===p.charAt(64)&&f--,f%1!=0)throw new Error("Invalid base64 input, bad content length.");for(l=c.uint8array?new Uint8Array(0|f):new Array(0|f);o<e.length;)t=p.indexOf(e.charAt(o++))<<2|(i=p.indexOf(e.charAt(o++)))>>4,r=(15&i)<<4|(s=p.indexOf(e.charAt(o++)))>>2,n=(3&s)<<6|(a=p.indexOf(e.charAt(o++))),l[h++]=t,64!==s&&(l[h++]=r),64!==a&&(l[h++]=n);return l}},{"./support":30,"./utils":32}],2:[function(e,t,r){"use strict";var n=e("./external"),i=e("./stream/DataWorker"),s=e("./stream/Crc32Probe"),a=e("./stream/DataLengthProbe");function o(e,t,r,n,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=r,this.compression=n,this.compressedContent=i}o.prototype={getContentWorker:function(){var e=new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),t=this;return e.on("end",function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),e},getCompressedWorker:function(){return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},o.createWorkerFrom=function(e,t,r){return e.pipe(new s).pipe(new a("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new a("compressedSize")).withStreamInfo("compression",t)},t.exports=o},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,r){"use strict";var n=e("./stream/GenericWorker");r.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},r.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,r){"use strict";var n=e("./utils");var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t){return void 0!==e&&e.length?"string"!==n.getTypeOf(e)?function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}(0|t,e,e.length,0):function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t.charCodeAt(a))];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,r){"use strict";r.base64=!1,r.binary=!1,r.dir=!1,r.createFolders=!0,r.date=null,r.compression=null,r.compressionOptions=null,r.comment=null,r.unixPermissions=null,r.dosPermissions=null},{}],6:[function(e,t,r){"use strict";var n=null;n="undefined"!=typeof Promise?Promise:e("lie"),t.exports={Promise:n}},{lie:37}],7:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Uint32Array,i=e("pako"),s=e("./utils"),a=e("./stream/GenericWorker"),o=n?"uint8array":"array";function h(e,t){a.call(this,"FlateWorker/"+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}r.magic="\b\0",s.inherits(h,a),h.prototype.processChunk=function(e){this.meta=e.meta,null===this._pako&&this._createPako(),this._pako.push(s.transformTo(o,e.data),!1)},h.prototype.flush=function(){a.prototype.flush.call(this),null===this._pako&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var t=this;this._pako.onData=function(e){t.push({data:e,meta:t.meta})}},r.compressWorker=function(e){return new h("Deflate",e)},r.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,r){"use strict";function A(e,t){var r,n="";for(r=0;r<t;r++)n+=String.fromCharCode(255&e),e>>>=8;return n}function n(e,t,r,n,i,s){var a,o,h=e.file,u=e.compression,l=s!==O.utf8encode,f=I.transformTo("string",s(h.name)),c=I.transformTo("string",O.utf8encode(h.name)),d=h.comment,p=I.transformTo("string",s(d)),m=I.transformTo("string",O.utf8encode(d)),_=c.length!==h.name.length,g=m.length!==d.length,b="",v="",y="",w=h.dir,k=h.date,x={crc32:0,compressedSize:0,uncompressedSize:0};t&&!r||(x.crc32=e.crc32,x.compressedSize=e.compressedSize,x.uncompressedSize=e.uncompressedSize);var S=0;t&&(S|=8),l||!_&&!g||(S|=2048);var z=0,C=0;w&&(z|=16),"UNIX"===i?(C=798,z|=function(e,t){var r=e;return e||(r=t?16893:33204),(65535&r)<<16}(h.unixPermissions,w)):(C=20,z|=function(e){return 63&(e||0)}(h.dosPermissions)),a=k.getUTCHours(),a<<=6,a|=k.getUTCMinutes(),a<<=5,a|=k.getUTCSeconds()/2,o=k.getUTCFullYear()-1980,o<<=4,o|=k.getUTCMonth()+1,o<<=5,o|=k.getUTCDate(),_&&(v=A(1,1)+A(B(f),4)+c,b+="up"+A(v.length,2)+v),g&&(y=A(1,1)+A(B(p),4)+m,b+="uc"+A(y.length,2)+y);var E="";return E+="\n\0",E+=A(S,2),E+=u.magic,E+=A(a,2),E+=A(o,2),E+=A(x.crc32,4),E+=A(x.compressedSize,4),E+=A(x.uncompressedSize,4),E+=A(f.length,2),E+=A(b.length,2),{fileRecord:R.LOCAL_FILE_HEADER+E+f+b,dirRecord:R.CENTRAL_FILE_HEADER+A(C,2)+E+A(p.length,2)+"\0\0\0\0"+A(z,4)+A(n,4)+f+b+p}}var I=e("../utils"),i=e("../stream/GenericWorker"),O=e("../utf8"),B=e("../crc32"),R=e("../signature");function s(e,t,r,n){i.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=r,this.encodeFileName=n,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}I.inherits(s,i),s.prototype.push=function(e){var t=e.meta.percent||0,r=this.entriesCount,n=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,i.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:r?(t+100*(r-n-1))/r:100}}))},s.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var r=n(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:r.fileRecord,meta:{percent:0}})}else this.accumulate=!0},s.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,r=n(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(r.dirRecord),t)this.push({data:function(e){return R.DATA_DESCRIPTOR+A(e.crc32,4)+A(e.compressedSize,4)+A(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:r.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},s.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var r=this.bytesWritten-e,n=function(e,t,r,n,i){var s=I.transformTo("string",i(n));return R.CENTRAL_DIRECTORY_END+"\0\0\0\0"+A(e,2)+A(e,2)+A(t,4)+A(r,4)+A(s.length,2)+s}(this.dirRecords.length,r,e,this.zipComment,this.encodeFileName);this.push({data:n,meta:{percent:100}})},s.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},s.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on("error",function(e){t.error(e)}),this},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},s.prototype.error=function(e){var t=this._sources;if(!i.prototype.error.call(this,e))return!1;for(var r=0;r<t.length;r++)try{t[r].error(e)}catch(e){}return!0},s.prototype.lock=function(){i.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=s},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,r){"use strict";var u=e("../compressions"),n=e("./ZipFileWorker");r.generateWorker=function(e,a,t){var o=new n(a.streamFiles,t,a.platform,a.encodeFileName),h=0;try{e.forEach(function(e,t){h++;var r=function(e,t){var r=e||t,n=u[r];if(!n)throw new Error(r+" is not a valid compression method !");return n}(t.options.compression,a.compression),n=t.options.compressionOptions||a.compressionOptions||{},i=t.dir,s=t.date;t._compressWorker(r,n).withStreamInfo("file",{name:e,dir:i,date:s,comment:t.comment||"",unixPermissions:t.unixPermissions,dosPermissions:t.dosPermissions}).pipe(o)}),o.entriesCount=h}catch(e){o.error(e)}return o}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,r){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var e=new n;for(var t in this)"function"!=typeof this[t]&&(e[t]=this[t]);return e}}(n.prototype=e("./object")).loadAsync=e("./load"),n.support=e("./support"),n.defaults=e("./defaults"),n.version="3.10.2",n.loadAsync=function(e,t){return(new n).loadAsync(e,t)},n.external=e("./external"),t.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,r){"use strict";var u=e("./utils"),i=e("./external"),n=e("./utf8"),s=e("./zipEntries"),a=e("./stream/Crc32Probe"),l=e("./nodejsUtils");function f(n){return new i.Promise(function(e,t){var r=n.decompressed.getContentWorker().pipe(new a);r.on("error",function(e){t(e)}).on("end",function(){r.streamInfo.crc32!==n.decompressed.crc32?t(new Error("Corrupted zip : CRC32 mismatch")):e()}).resume()})}t.exports=function(e,o){var h=this;return o=u.extend(o||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:n.utf8decode}),l.isNode&&l.isStream(e)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):u.prepareContent("the loaded zip file",e,!0,o.optimizedBinaryString,o.base64).then(function(e){var t=new s(o);return t.load(e),t}).then(function(e){var t=[i.Promise.resolve(e)],r=e.files;if(o.checkCRC32)for(var n=0;n<r.length;n++)t.push(f(r[n]));return i.Promise.all(t)}).then(function(e){for(var t=e.shift(),r=t.files,n=0;n<r.length;n++){var i=r[n],s=i.fileNameStr,a=u.resolve(i.fileNameStr);h.file(a,i.decompressed,{binary:!0,optimizedBinaryString:!0,date:i.date,dir:i.dir,comment:i.fileCommentStr.length?i.fileCommentStr:null,unixPermissions:i.unixPermissions,dosPermissions:i.dosPermissions,createFolders:o.createFolders}),i.dir||(h.file(a).unsafeOriginalName=s)}return t.zipComment.length&&(h.comment=t.zipComment),h})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../stream/GenericWorker");function s(e,t){i.call(this,"Nodejs stream input adapter for "+e),this._upstreamEnded=!1,this._bindStream(t)}n.inherits(s,i),s.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on("data",function(e){t.push({data:e,meta:{percent:0}})}).on("error",function(e){t.isPaused?this.generatedError=e:t.error(e)}).on("end",function(){t.isPaused?t._upstreamEnded=!0:t.end()})},s.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,r){"use strict";var i=e("readable-stream").Readable;function n(e,t,r){i.call(this,t),this._helper=e;var n=this;e.on("data",function(e,t){n.push(e)||n._helper.pause(),r&&r(t)}).on("error",function(e){n.emit("error",e)}).on("end",function(){n.push(null)})}e("../utils").inherits(n,i),n.prototype._read=function(){this._helper.resume()},t.exports=n},{"../utils":32,"readable-stream":16}],14:[function(e,t,r){"use strict";t.exports={isNode:"undefined"!=typeof Buffer,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if("number"==typeof e)throw new Error('The "data" argument must not be a number');return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&"function"==typeof e.on&&"function"==typeof e.pause&&"function"==typeof e.resume}}},{}],15:[function(e,t,r){"use strict";function s(e,t,r){var n,i=u.getTypeOf(t),s=u.extend(r||{},f);s.date=s.date||new Date,null!==s.compression&&(s.compression=s.compression.toUpperCase()),"string"==typeof s.unixPermissions&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=g(e)),s.createFolders&&(n=_(e))&&b.call(this,n,!0);var a="string"===i&&!1===s.binary&&!1===s.base64;r&&void 0!==r.binary||(s.binary=!a),(t instanceof c&&0===t.uncompressedSize||s.dir||!t||0===t.length)&&(s.base64=!1,s.binary=!0,t="",s.compression="STORE",i="string");var o=null;o=t instanceof c||t instanceof l?t:p.isNode&&p.isStream(t)?new m(e,t):u.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var h=new d(e,o,s);this.files[e]=h}var i=e("./utf8"),u=e("./utils"),l=e("./stream/GenericWorker"),a=e("./stream/StreamHelper"),f=e("./defaults"),c=e("./compressedObject"),d=e("./zipObject"),o=e("./generate"),p=e("./nodejsUtils"),m=e("./nodejs/NodejsStreamInputAdapter"),_=function(e){"/"===e.slice(-1)&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf("/");return 0<t?e.substring(0,t):""},g=function(e){return"/"!==e.slice(-1)&&(e+="/"),e},b=function(e,t){return t=void 0!==t?t:f.createFolders,e=g(e),this.files[e]||s.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function h(e){return"[object RegExp]"===Object.prototype.toString.call(e)}var n={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(e){var t,r,n;for(t in this.files)n=this.files[t],(r=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(r,n)},filter:function(r){var n=[];return this.forEach(function(e,t){r(e,t)&&n.push(t)}),n},file:function(e,t,r){if(1!==arguments.length)return e=this.root+e,s.call(this,e,t,r),this;if(h(e)){var n=e;return this.filter(function(e,t){return!t.dir&&n.test(e)})}var i=this.files[this.root+e];return i&&!i.dir?i:null},folder:function(r){if(!r)return this;if(h(r))return this.filter(function(e,t){return t.dir&&r.test(e)});var e=this.root+r,t=b.call(this,e),n=this.clone();return n.root=t.name,n},remove:function(r){r=this.root+r;var e=this.files[r];if(e||("/"!==r.slice(-1)&&(r+="/"),e=this.files[r]),e&&!e.dir)delete this.files[r];else for(var t=this.filter(function(e,t){return t.name.slice(0,r.length)===r}),n=0;n<t.length;n++)delete this.files[t[n].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(e){var t,r={};try{if((r=u.extend(e||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=r.type.toLowerCase(),r.compression=r.compression.toUpperCase(),"binarystring"===r.type&&(r.type="string"),!r.type)throw new Error("No output type specified.");u.checkSupport(r.type),"darwin"!==r.platform&&"freebsd"!==r.platform&&"linux"!==r.platform&&"sunos"!==r.platform||(r.platform="UNIX"),"win32"===r.platform&&(r.platform="DOS");var n=r.comment||this.comment||"";t=o.generateWorker(this,r,n)}catch(e){(t=new l("error")).error(e)}return new a(t,r.type||"string",r.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e=e||{}).type||(e.type="nodebuffer"),this.generateInternalStream(e).toNodejsStream(t)}};t.exports=n},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,r){"use strict";t.exports=e("stream")},{stream:void 0}],17:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.length-4;0<=s;--s)if(this.data[s]===t&&this.data[s+1]===r&&this.data[s+2]===n&&this.data[s+3]===i)return s-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.readData(4);return t===s[0]&&r===s[1]&&n===s[2]&&i===s[3]},i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,r){"use strict";var n=e("../utils");function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+e+"). Corrupted zip ?")},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,r=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)r=(r<<8)+this.byteAt(t);return this.index+=e,r},readString:function(e){return n.transformTo("string",this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,r){"use strict";var n=e("./Uint8ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,r){"use strict";var n=e("./ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return new Uint8Array(0);var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../support"),s=e("./ArrayReader"),a=e("./StringReader"),o=e("./NodeBufferReader"),h=e("./Uint8ArrayReader");t.exports=function(e){var t=n.getTypeOf(e);return n.checkSupport(t),"string"!==t||i.uint8array?"nodebuffer"===t?new o(e):i.uint8array?new h(n.transformTo("uint8array",e)):new s(n.transformTo("array",e)):new a(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,r){"use strict";r.LOCAL_FILE_HEADER="PK",r.CENTRAL_FILE_HEADER="PK",r.CENTRAL_DIRECTORY_END="PK",r.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK",r.ZIP64_CENTRAL_DIRECTORY_END="PK",r.DATA_DESCRIPTOR="PK\b"},{}],24:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../utils");function s(e){n.call(this,"ConvertWorker to "+e),this.destType=e}i.inherits(s,n),s.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../crc32");function s(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(s,n),s.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataLengthProbe for "+e),this.propName=e,this.withStreamInfo(e,0)}n.inherits(s,i),s.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataWorker");var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=n.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}n.inherits(s,i),s.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":e=this.data.substring(this.index,t);break;case"uint8array":e=this.data.subarray(this.index,t);break;case"array":case"nodebuffer":e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,r){"use strict";function n(e){this.name=e||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(e){this.emit("data",e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(e){this.emit("error",e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit("error",e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var r=0;r<this._listeners[e].length;r++)this._listeners[e][r].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.end()}),e.on("error",function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e="Worker "+this.name;return this.previous?this.previous+" -> "+e:e}},t.exports=n},{}],29:[function(e,t,r){"use strict";var h=e("../utils"),i=e("./ConvertWorker"),s=e("./GenericWorker"),u=e("../base64"),n=e("../support"),a=e("../external"),o=null;if(n.nodestream)try{o=e("../nodejs/NodejsStreamOutputAdapter")}catch(e){}function l(e,o){return new a.Promise(function(t,r){var n=[],i=e._internalType,s=e._outputType,a=e._mimeType;e.on("data",function(e,t){n.push(e),o&&o(t)}).on("error",function(e){n=[],r(e)}).on("end",function(){try{var e=function(e,t,r){switch(e){case"blob":return h.newBlob(h.transformTo("arraybuffer",t),r);case"base64":return u.encode(t);default:return h.transformTo(e,t)}}(s,function(e,t){var r,n=0,i=null,s=0;for(r=0;r<t.length;r++)s+=t[r].length;switch(e){case"string":return t.join("");case"array":return Array.prototype.concat.apply([],t);case"uint8array":for(i=new Uint8Array(s),r=0;r<t.length;r++)i.set(t[r],n),n+=t[r].length;return i;case"nodebuffer":return Buffer.concat(t);default:throw new Error("concat : unsupported type '"+e+"'")}}(i,n),a);t(e)}catch(e){r(e)}n=[]}).resume()})}function f(e,t,r){var n=t;switch(t){case"blob":case"arraybuffer":n="uint8array";break;case"base64":n="string"}try{this._internalType=n,this._outputType=t,this._mimeType=r,h.checkSupport(n),this._worker=e.pipe(new i(n)),e.lock()}catch(e){this._worker=new s("error"),this._worker.error(e)}}f.prototype={accumulate:function(e){return l(this,e)},on:function(e,t){var r=this;return"data"===e?this._worker.on(e,function(e){t.call(r,e.data,e.meta)}):this._worker.on(e,function(){h.delay(t,arguments,r)}),this},resume:function(){return h.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(h.checkSupport("nodestream"),"nodebuffer"!==this._outputType)throw new Error(this._outputType+" is not supported by this method");return new o(this,{objectMode:"nodebuffer"!==this._outputType},e)}},t.exports=f},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,r){"use strict";if(r.base64=!0,r.array=!0,r.string=!0,r.arraybuffer="undefined"!=typeof ArrayBuffer&&"undefined"!=typeof Uint8Array,r.nodebuffer="undefined"!=typeof Buffer,r.uint8array="undefined"!=typeof Uint8Array,"undefined"==typeof ArrayBuffer)r.blob=!1;else{var n=new ArrayBuffer(0);try{r.blob=0===new Blob([n],{type:"application/zip"}).size}catch(e){try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(n),r.blob=0===i.getBlob("application/zip").size}catch(e){r.blob=!1}}}try{r.nodestream=!!e("readable-stream").Readable}catch(e){r.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,s){"use strict";for(var o=e("./utils"),h=e("./support"),r=e("./nodejsUtils"),n=e("./stream/GenericWorker"),u=new Array(256),i=0;i<256;i++)u[i]=252<=i?6:248<=i?5:240<=i?4:224<=i?3:192<=i?2:1;u[254]=u[254]=1;function a(){n.call(this,"utf-8 decode"),this.leftOver=null}function l(){n.call(this,"utf-8 encode")}s.utf8encode=function(e){return h.nodebuffer?r.newBufferFrom(e,"utf-8"):function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=h.uint8array?new Uint8Array(o):new Array(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t}(e)},s.utf8decode=function(e){return h.nodebuffer?o.transformTo("nodebuffer",e).toString("utf-8"):function(e){var t,r,n,i,s=e.length,a=new Array(2*s);for(t=r=0;t<s;)if((n=e[t++])<128)a[r++]=n;else if(4<(i=u[n]))a[r++]=65533,t+=i-1;else{for(n&=2===i?31:3===i?15:7;1<i&&t<s;)n=n<<6|63&e[t++],i--;1<i?a[r++]=65533:n<65536?a[r++]=n:(n-=65536,a[r++]=55296|n>>10&1023,a[r++]=56320|1023&n)}return a.length!==r&&(a.subarray?a=a.subarray(0,r):a.length=r),o.applyFromCharCode(a)}(e=o.transformTo(h.uint8array?"uint8array":"array",e))},o.inherits(a,n),a.prototype.processChunk=function(e){var t=o.transformTo(h.uint8array?"uint8array":"array",e.data);if(this.leftOver&&this.leftOver.length){if(h.uint8array){var r=t;(t=new Uint8Array(r.length+this.leftOver.length)).set(this.leftOver,0),t.set(r,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var n=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}(t),i=t;n!==t.length&&(h.uint8array?(i=t.subarray(0,n),this.leftOver=t.subarray(n,t.length)):(i=t.slice(0,n),this.leftOver=t.slice(n,t.length))),this.push({data:s.utf8decode(i),meta:e.meta})},a.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=a,o.inherits(l,n),l.prototype.processChunk=function(e){this.push({data:s.utf8encode(e.data),meta:e.meta})},s.Utf8EncodeWorker=l},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,a){"use strict";var o=e("./support"),h=e("./base64"),r=e("./nodejsUtils"),u=e("./external");function n(e){return e}function l(e,t){for(var r=0;r<e.length;++r)t[r]=255&e.charCodeAt(r);return t}e("setimmediate"),a.newBlob=function(t,r){a.checkSupport("blob");try{return new Blob([t],{type:r})}catch(e){try{var n=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return n.append(t),n.getBlob(r)}catch(e){throw new Error("Bug : can't construct the Blob.")}}};var i={stringifyByChunk:function(e,t,r){var n=[],i=0,s=e.length;if(s<=r)return String.fromCharCode.apply(null,e);for(;i<s;)"array"===t||"nodebuffer"===t?n.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+r,s)))):n.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+r,s)))),i+=r;return n.join("")},stringifyByChar:function(e){for(var t="",r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return t},applyCanBeUsed:{uint8array:function(){try{return o.uint8array&&1===String.fromCharCode.apply(null,new Uint8Array(1)).length}catch(e){return!1}}(),nodebuffer:function(){try{return o.nodebuffer&&1===String.fromCharCode.apply(null,r.allocBuffer(1)).length}catch(e){return!1}}()}};function s(e){var t=65536,r=a.getTypeOf(e),n=!0;if("uint8array"===r?n=i.applyCanBeUsed.uint8array:"nodebuffer"===r&&(n=i.applyCanBeUsed.nodebuffer),n)for(;1<t;)try{return i.stringifyByChunk(e,r,t)}catch(e){t=Math.floor(t/2)}return i.stringifyByChar(e)}function f(e,t){for(var r=0;r<e.length;r++)t[r]=e[r];return t}a.applyFromCharCode=s;var c={};c.string={string:n,array:function(e){return l(e,new Array(e.length))},arraybuffer:function(e){return c.string.uint8array(e).buffer},uint8array:function(e){return l(e,new Uint8Array(e.length))},nodebuffer:function(e){return l(e,r.allocBuffer(e.length))}},c.array={string:s,array:n,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(e)}},c.arraybuffer={string:function(e){return s(new Uint8Array(e))},array:function(e){return f(new Uint8Array(e),new Array(e.byteLength))},arraybuffer:n,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(new Uint8Array(e))}},c.uint8array={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:n,nodebuffer:function(e){return r.newBufferFrom(e)}},c.nodebuffer={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return c.nodebuffer.uint8array(e).buffer},uint8array:function(e){return f(e,new Uint8Array(e.length))},nodebuffer:n},a.transformTo=function(e,t){if(t=t||"",!e)return t;a.checkSupport(e);var r=a.getTypeOf(t);return c[r][e](t)},a.resolve=function(e){for(var t=e.split("/"),r=[],n=0;n<t.length;n++){var i=t[n];"."===i||""===i&&0!==n&&n!==t.length-1||(".."===i?r.pop():r.push(i))}return r.join("/")},a.getTypeOf=function(e){if("string"==typeof e)return"string";var t=Object.prototype.toString.call(e);return"[object Array]"===t?"array":o.nodebuffer&&r.isBuffer(e)?"nodebuffer":o.uint8array&&"[object Uint8Array]"===t?"uint8array":o.arraybuffer&&"[object ArrayBuffer]"===t?"arraybuffer":void 0},a.checkSupport=function(e){if(!o[e.toLowerCase()])throw new Error(e+" is not supported by this platform")},a.MAX_VALUE_16BITS=65535,a.MAX_VALUE_32BITS=-1,a.pretty=function(e){var t,r,n="";for(r=0;r<(e||"").length;r++)n+="\\x"+((t=e.charCodeAt(r))<16?"0":"")+t.toString(16).toUpperCase();return n},a.delay=function(e,t,r){setImmediate(function(){e.apply(r||null,t||[])})},a.inherits=function(e,t){function r(){}r.prototype=t.prototype,e.prototype=new r},a.extend=function(){var e,t,r={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&void 0===r[t]&&(r[t]=arguments[e][t]);return r},a.prepareContent=function(r,e,n,i,s){return u.Promise.resolve(e).then(function(n){return o.blob&&(n instanceof Blob||-1!==["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(n)))?void 0!==Blob.prototype.arrayBuffer?n.arrayBuffer():"undefined"!=typeof FileReader?new u.Promise(function(t,r){var e=new FileReader;e.onload=function(e){t(e.target.result)},e.onerror=function(e){r(e.target.error)},e.readAsArrayBuffer(n)}):u.Promise.reject(new Error(r+" is a Blob, but we have no way of reading it.")):n}).then(function(e){var t=a.getTypeOf(e);return t?("arraybuffer"===t?e=a.transformTo("uint8array",e):"string"===t&&(s?e=h.decode(e):n&&!0!==i&&(e=function(e){return l(e,o.uint8array?new Uint8Array(e.length):new Array(e.length))}(e))),e):u.Promise.reject(new Error("Can't read the data of '"+r+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),i=e("./utils"),s=e("./signature"),a=e("./zipEntry"),o=e("./support");function h(e){this.files=[],this.loadOptions=e}h.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(t)+", expected "+i.pretty(e)+")")}},isSignature:function(e,t){var r=this.reader.index;this.reader.setIndex(e);var n=this.reader.readString(4)===t;return this.reader.setIndex(r),n},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=o.uint8array?"uint8array":"array",r=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(r)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,r,n=this.zip64EndOfCentralSize-44;0<n;)e=this.reader.readInt(2),t=this.reader.readInt(4),r=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:r}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var e,t;for(e=0;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(e=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&0!==this.centralDirRecords&&0===this.files.length)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(e<0)throw!this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html"):new Error("Corrupted zip: can't find end of central directory");this.reader.setIndex(e);var t=e;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(e),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var r=this.centralDirOffset+this.centralDirSize;this.zip64&&(r+=20,r+=12+this.zip64EndOfCentralSize);var n=t-r;if(0<n)this.isSignature(t,s.CENTRAL_FILE_HEADER)||(this.reader.zero=n);else if(n<0)throw new Error("Corrupted zip: missing "+Math.abs(n)+" bytes.")},prepareReader:function(e){this.reader=n(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),s=e("./utils"),i=e("./compressedObject"),a=e("./crc32"),o=e("./utf8"),h=e("./compressions"),u=e("./support");function l(e,t){this.options=e,this.loadOptions=t}l.prototype={isEncrypted:function(){return 1==(1&this.bitFlag)},useUTF8:function(){return 2048==(2048&this.bitFlag)},readLocalPart:function(e){var t,r;if(e.skip(22),this.fileNameLength=e.readInt(2),r=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(r),-1===this.compressedSize||-1===this.uncompressedSize)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if(null===(t=function(e){for(var t in h)if(Object.prototype.hasOwnProperty.call(h,t)&&h[t].magic===e)return h[t];return null}(this.compressionMethod)))throw new Error("Corrupted zip : compression "+s.pretty(this.compressionMethod)+" unknown (inner file : "+s.transformTo("string",this.fileName)+")");this.decompressed=new i(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),0==e&&(this.dosPermissions=63&this.externalFileAttributes),3==e&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||"/"!==this.fileNameStr.slice(-1)||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=n(this.extraFields[1].value);this.uncompressedSize===s.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===s.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===s.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===s.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,r,n,i=e.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});e.index+4<i;)t=e.readInt(2),r=e.readInt(2),n=e.readData(r),this.extraFields[t]={id:t,length:r,value:n};e.setIndex(i)},handleUTF8:function(){var e=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=o.utf8decode(this.fileName),this.fileCommentStr=o.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(null!==t)this.fileNameStr=t;else{var r=s.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(r)}var n=this.findExtraFieldUnicodeComment();if(null!==n)this.fileCommentStr=n;else{var i=s.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(i)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileName)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileComment)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null}},t.exports=l},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,r){"use strict";function n(e,t,r){this.name=e,this.dir=r.dir,this.date=r.date,this.comment=r.comment,this.unixPermissions=r.unixPermissions,this.dosPermissions=r.dosPermissions,this._data=t,this._dataBinary=r.binary,this.options={compression:r.compression,compressionOptions:r.compressionOptions}}var s=e("./stream/StreamHelper"),i=e("./stream/DataWorker"),a=e("./utf8"),o=e("./compressedObject"),h=e("./stream/GenericWorker");n.prototype={internalStream:function(e){var t=null,r="string";try{if(!e)throw new Error("No output type specified.");var n="string"===(r=e.toLowerCase())||"text"===r;"binarystring"!==r&&"text"!==r||(r="string"),t=this._decompressWorker();var i=!this._dataBinary;i&&!n&&(t=t.pipe(new a.Utf8EncodeWorker)),!i&&n&&(t=t.pipe(new a.Utf8DecodeWorker))}catch(e){(t=new h("error")).error(e)}return new s(t,r,"")},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||"nodebuffer").toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof o&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var r=this._decompressWorker();return this._dataBinary||(r=r.pipe(new a.Utf8EncodeWorker)),o.createWorkerFrom(r,e,t)},_decompressWorker:function(){return this._data instanceof o?this._data.getContentWorker():this._data instanceof h?this._data:new i(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],l=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},f=0;f<u.length;f++)n.prototype[u[f]]=l;t.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,l,t){(function(t){"use strict";var r,n,e=t.MutationObserver||t.WebKitMutationObserver;if(e){var i=0,s=new e(u),a=t.document.createTextNode("");s.observe(a,{characterData:!0}),r=function(){a.data=i=++i%2}}else if(t.setImmediate||void 0===t.MessageChannel)r="document"in t&&"onreadystatechange"in t.document.createElement("script")?function(){var e=t.document.createElement("script");e.onreadystatechange=function(){u(),e.onreadystatechange=null,e.parentNode.removeChild(e),e=null},t.document.documentElement.appendChild(e)}:function(){setTimeout(u,0)};else{var o=new t.MessageChannel;o.port1.onmessage=u,r=function(){o.port2.postMessage(0)}}var h=[];function u(){var e,t;n=!0;for(var r=h.length;r;){for(t=h,h=[],e=-1;++e<r;)t[e]();r=h.length}n=!1}l.exports=function(e){1!==h.push(e)||n||r()}}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],37:[function(e,t,r){"use strict";var i=e("immediate");function u(){}var l={},s=["REJECTED"],a=["FULFILLED"],n=["PENDING"];function o(e){if("function"!=typeof e)throw new TypeError("resolver must be a function");this.state=n,this.queue=[],this.outcome=void 0,e!==u&&d(this,e)}function h(e,t,r){this.promise=e,"function"==typeof t&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),"function"==typeof r&&(this.onRejected=r,this.callRejected=this.otherCallRejected)}function f(t,r,n){i(function(){var e;try{e=r(n)}catch(e){return l.reject(t,e)}e===t?l.reject(t,new TypeError("Cannot resolve promise with itself")):l.resolve(t,e)})}function c(e){var t=e&&e.then;if(e&&("object"==typeof e||"function"==typeof e)&&"function"==typeof t)return function(){t.apply(e,arguments)}}function d(t,e){var r=!1;function n(e){r||(r=!0,l.reject(t,e))}function i(e){r||(r=!0,l.resolve(t,e))}var s=p(function(){e(i,n)});"error"===s.status&&n(s.value)}function p(e,t){var r={};try{r.value=e(t),r.status="success"}catch(e){r.status="error",r.value=e}return r}(t.exports=o).prototype.finally=function(t){if("function"!=typeof t)return this;var r=this.constructor;return this.then(function(e){return r.resolve(t()).then(function(){return e})},function(e){return r.resolve(t()).then(function(){throw e})})},o.prototype.catch=function(e){return this.then(null,e)},o.prototype.then=function(e,t){if("function"!=typeof e&&this.state===a||"function"!=typeof t&&this.state===s)return this;var r=new this.constructor(u);this.state!==n?f(r,this.state===a?e:t,this.outcome):this.queue.push(new h(r,e,t));return r},h.prototype.callFulfilled=function(e){l.resolve(this.promise,e)},h.prototype.otherCallFulfilled=function(e){f(this.promise,this.onFulfilled,e)},h.prototype.callRejected=function(e){l.reject(this.promise,e)},h.prototype.otherCallRejected=function(e){f(this.promise,this.onRejected,e)},l.resolve=function(e,t){var r=p(c,t);if("error"===r.status)return l.reject(e,r.value);var n=r.value;if(n)d(e,n);else{e.state=a,e.outcome=t;for(var i=-1,s=e.queue.length;++i<s;)e.queue[i].callFulfilled(t)}return e},l.reject=function(e,t){e.state=s,e.outcome=t;for(var r=-1,n=e.queue.length;++r<n;)e.queue[r].callRejected(t);return e},o.resolve=function(e){if(e instanceof this)return e;return l.resolve(new this(u),e)},o.reject=function(e){var t=new this(u);return l.reject(t,e)},o.all=function(e){var r=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var n=e.length,i=!1;if(!n)return this.resolve([]);var s=new Array(n),a=0,t=-1,o=new this(u);for(;++t<n;)h(e[t],t);return o;function h(e,t){r.resolve(e).then(function(e){s[t]=e,++a!==n||i||(i=!0,l.resolve(o,s))},function(e){i||(i=!0,l.reject(o,e))})}},o.race=function(e){var t=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var r=e.length,n=!1;if(!r)return this.resolve([]);var i=-1,s=new this(u);for(;++i<r;)a=e[i],t.resolve(a).then(function(e){n||(n=!0,l.resolve(s,e))},function(e){n||(n=!0,l.reject(s,e))});var a;return s}},{immediate:36}],38:[function(e,t,r){"use strict";var n={};(0,e("./lib/utils/common").assign)(n,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),t.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,r){"use strict";var a=e("./zlib/deflate"),o=e("./utils/common"),h=e("./utils/strings"),i=e("./zlib/messages"),s=e("./zlib/zstream"),u=Object.prototype.toString,l=0,f=-1,c=0,d=8;function p(e){if(!(this instanceof p))return new p(e);this.options=o.assign({level:f,method:d,chunkSize:16384,windowBits:15,memLevel:8,strategy:c,to:""},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var r=a.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(r!==l)throw new Error(i[r]);if(t.header&&a.deflateSetHeader(this.strm,t.header),t.dictionary){var n;if(n="string"==typeof t.dictionary?h.string2buf(t.dictionary):"[object ArrayBuffer]"===u.call(t.dictionary)?new Uint8Array(t.dictionary):t.dictionary,(r=a.deflateSetDictionary(this.strm,n))!==l)throw new Error(i[r]);this._dict_set=!0}}function n(e,t){var r=new p(t);if(r.push(e,!0),r.err)throw r.msg||i[r.err];return r.result}p.prototype.push=function(e,t){var r,n,i=this.strm,s=this.options.chunkSize;if(this.ended)return!1;n=t===~~t?t:!0===t?4:0,"string"==typeof e?i.input=h.string2buf(e):"[object ArrayBuffer]"===u.call(e)?i.input=new Uint8Array(e):i.input=e,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new o.Buf8(s),i.next_out=0,i.avail_out=s),1!==(r=a.deflate(i,n))&&r!==l)return this.onEnd(r),!(this.ended=!0);0!==i.avail_out&&(0!==i.avail_in||4!==n&&2!==n)||("string"===this.options.to?this.onData(h.buf2binstring(o.shrinkBuf(i.output,i.next_out))):this.onData(o.shrinkBuf(i.output,i.next_out)))}while((0<i.avail_in||0===i.avail_out)&&1!==r);return 4===n?(r=a.deflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===l):2!==n||(this.onEnd(l),!(i.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Deflate=p,r.deflate=n,r.deflateRaw=function(e,t){return(t=t||{}).raw=!0,n(e,t)},r.gzip=function(e,t){return(t=t||{}).gzip=!0,n(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,r){"use strict";var c=e("./zlib/inflate"),d=e("./utils/common"),p=e("./utils/strings"),m=e("./zlib/constants"),n=e("./zlib/messages"),i=e("./zlib/zstream"),s=e("./zlib/gzheader"),_=Object.prototype.toString;function a(e){if(!(this instanceof a))return new a(e);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,0===t.windowBits&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&0==(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new i,this.strm.avail_out=0;var r=c.inflateInit2(this.strm,t.windowBits);if(r!==m.Z_OK)throw new Error(n[r]);this.header=new s,c.inflateGetHeader(this.strm,this.header)}function o(e,t){var r=new a(t);if(r.push(e,!0),r.err)throw r.msg||n[r.err];return r.result}a.prototype.push=function(e,t){var r,n,i,s,a,o,h=this.strm,u=this.options.chunkSize,l=this.options.dictionary,f=!1;if(this.ended)return!1;n=t===~~t?t:!0===t?m.Z_FINISH:m.Z_NO_FLUSH,"string"==typeof e?h.input=p.binstring2buf(e):"[object ArrayBuffer]"===_.call(e)?h.input=new Uint8Array(e):h.input=e,h.next_in=0,h.avail_in=h.input.length;do{if(0===h.avail_out&&(h.output=new d.Buf8(u),h.next_out=0,h.avail_out=u),(r=c.inflate(h,m.Z_NO_FLUSH))===m.Z_NEED_DICT&&l&&(o="string"==typeof l?p.string2buf(l):"[object ArrayBuffer]"===_.call(l)?new Uint8Array(l):l,r=c.inflateSetDictionary(this.strm,o)),r===m.Z_BUF_ERROR&&!0===f&&(r=m.Z_OK,f=!1),r!==m.Z_STREAM_END&&r!==m.Z_OK)return this.onEnd(r),!(this.ended=!0);h.next_out&&(0!==h.avail_out&&r!==m.Z_STREAM_END&&(0!==h.avail_in||n!==m.Z_FINISH&&n!==m.Z_SYNC_FLUSH)||("string"===this.options.to?(i=p.utf8border(h.output,h.next_out),s=h.next_out-i,a=p.buf2string(h.output,i),h.next_out=s,h.avail_out=u-s,s&&d.arraySet(h.output,h.output,i,s,0),this.onData(a)):this.onData(d.shrinkBuf(h.output,h.next_out)))),0===h.avail_in&&0===h.avail_out&&(f=!0)}while((0<h.avail_in||0===h.avail_out)&&r!==m.Z_STREAM_END);return r===m.Z_STREAM_END&&(n=m.Z_FINISH),n===m.Z_FINISH?(r=c.inflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===m.Z_OK):n!==m.Z_SYNC_FLUSH||(this.onEnd(m.Z_OK),!(h.avail_out=0))},a.prototype.onData=function(e){this.chunks.push(e)},a.prototype.onEnd=function(e){e===m.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Inflate=a,r.inflate=o,r.inflateRaw=function(e,t){return(t=t||{}).raw=!0,o(e,t)},r.ungzip=o},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;r.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var r=t.shift();if(r){if("object"!=typeof r)throw new TypeError(r+"must be non-object");for(var n in r)r.hasOwnProperty(n)&&(e[n]=r[n])}}return e},r.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,r,n,i){if(t.subarray&&e.subarray)e.set(t.subarray(r,r+n),i);else for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){var t,r,n,i,s,a;for(t=n=0,r=e.length;t<r;t++)n+=e[t].length;for(a=new Uint8Array(n),t=i=0,r=e.length;t<r;t++)s=e[t],a.set(s,i),i+=s.length;return a}},s={arraySet:function(e,t,r,n,i){for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){return[].concat.apply([],e)}};r.setTyped=function(e){e?(r.Buf8=Uint8Array,r.Buf16=Uint16Array,r.Buf32=Int32Array,r.assign(r,i)):(r.Buf8=Array,r.Buf16=Array,r.Buf32=Array,r.assign(r,s))},r.setTyped(n)},{}],42:[function(e,t,r){"use strict";var h=e("./common"),i=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch(e){i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(e){s=!1}for(var u=new h.Buf8(256),n=0;n<256;n++)u[n]=252<=n?6:248<=n?5:240<=n?4:224<=n?3:192<=n?2:1;function l(e,t){if(t<65537&&(e.subarray&&s||!e.subarray&&i))return String.fromCharCode.apply(null,h.shrinkBuf(e,t));for(var r="",n=0;n<t;n++)r+=String.fromCharCode(e[n]);return r}u[254]=u[254]=1,r.string2buf=function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=new h.Buf8(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t},r.buf2binstring=function(e){return l(e,e.length)},r.binstring2buf=function(e){for(var t=new h.Buf8(e.length),r=0,n=t.length;r<n;r++)t[r]=e.charCodeAt(r);return t},r.buf2string=function(e,t){var r,n,i,s,a=t||e.length,o=new Array(2*a);for(r=n=0;r<a;)if((i=e[r++])<128)o[n++]=i;else if(4<(s=u[i]))o[n++]=65533,r+=s-1;else{for(i&=2===s?31:3===s?15:7;1<s&&r<a;)i=i<<6|63&e[r++],s--;1<s?o[n++]=65533:i<65536?o[n++]=i:(i-=65536,o[n++]=55296|i>>10&1023,o[n++]=56320|1023&i)}return l(o,n)},r.utf8border=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}},{"./common":41}],43:[function(e,t,r){"use strict";t.exports=function(e,t,r,n){for(var i=65535&e|0,s=e>>>16&65535|0,a=0;0!==r;){for(r-=a=2e3<r?2e3:r;s=s+(i=i+t[n++]|0)|0,--a;);i%=65521,s%=65521}return i|s<<16|0}},{}],44:[function(e,t,r){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,r){"use strict";var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}},{}],46:[function(e,t,r){"use strict";var h,c=e("../utils/common"),u=e("./trees"),d=e("./adler32"),p=e("./crc32"),n=e("./messages"),l=0,f=4,m=0,_=-2,g=-1,b=4,i=2,v=8,y=9,s=286,a=30,o=19,w=2*s+1,k=15,x=3,S=258,z=S+x+1,C=42,E=113,A=1,I=2,O=3,B=4;function R(e,t){return e.msg=n[t],t}function T(e){return(e<<1)-(4<e?9:0)}function D(e){for(var t=e.length;0<=--t;)e[t]=0}function F(e){var t=e.state,r=t.pending;r>e.avail_out&&(r=e.avail_out),0!==r&&(c.arraySet(e.output,t.pending_buf,t.pending_out,r,e.next_out),e.next_out+=r,t.pending_out+=r,e.total_out+=r,e.avail_out-=r,t.pending-=r,0===t.pending&&(t.pending_out=0))}function N(e,t){u._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,F(e.strm)}function U(e,t){e.pending_buf[e.pending++]=t}function P(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function L(e,t){var r,n,i=e.max_chain_length,s=e.strstart,a=e.prev_length,o=e.nice_match,h=e.strstart>e.w_size-z?e.strstart-(e.w_size-z):0,u=e.window,l=e.w_mask,f=e.prev,c=e.strstart+S,d=u[s+a-1],p=u[s+a];e.prev_length>=e.good_match&&(i>>=2),o>e.lookahead&&(o=e.lookahead);do{if(u[(r=t)+a]===p&&u[r+a-1]===d&&u[r]===u[s]&&u[++r]===u[s+1]){s+=2,r++;do{}while(u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&s<c);if(n=S-(c-s),s=c-S,a<n){if(e.match_start=t,o<=(a=n))break;d=u[s+a-1],p=u[s+a]}}}while((t=f[t&l])>h&&0!=--i);return a<=e.lookahead?a:e.lookahead}function j(e){var t,r,n,i,s,a,o,h,u,l,f=e.w_size;do{if(i=e.window_size-e.lookahead-e.strstart,e.strstart>=f+(f-z)){for(c.arraySet(e.window,e.window,f,f,0),e.match_start-=f,e.strstart-=f,e.block_start-=f,t=r=e.hash_size;n=e.head[--t],e.head[t]=f<=n?n-f:0,--r;);for(t=r=f;n=e.prev[--t],e.prev[t]=f<=n?n-f:0,--r;);i+=f}if(0===e.strm.avail_in)break;if(a=e.strm,o=e.window,h=e.strstart+e.lookahead,u=i,l=void 0,l=a.avail_in,u<l&&(l=u),r=0===l?0:(a.avail_in-=l,c.arraySet(o,a.input,a.next_in,l,h),1===a.state.wrap?a.adler=d(a.adler,o,l,h):2===a.state.wrap&&(a.adler=p(a.adler,o,l,h)),a.next_in+=l,a.total_in+=l,l),e.lookahead+=r,e.lookahead+e.insert>=x)for(s=e.strstart-e.insert,e.ins_h=e.window[s],e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+x-1])&e.hash_mask,e.prev[s&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=s,s++,e.insert--,!(e.lookahead+e.insert<x)););}while(e.lookahead<z&&0!==e.strm.avail_in)}function Z(e,t){for(var r,n;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!==r&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r)),e.match_length>=x)if(n=u._tr_tally(e,e.strstart-e.match_start,e.match_length-x),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=x){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,0!=--e.match_length;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else n=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(n&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function W(e,t){for(var r,n,i;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=x-1,0!==r&&e.prev_length<e.max_lazy_match&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r),e.match_length<=5&&(1===e.strategy||e.match_length===x&&4096<e.strstart-e.match_start)&&(e.match_length=x-1)),e.prev_length>=x&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-x,n=u._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-x),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!=--e.prev_length;);if(e.match_available=0,e.match_length=x-1,e.strstart++,n&&(N(e,!1),0===e.strm.avail_out))return A}else if(e.match_available){if((n=u._tr_tally(e,0,e.window[e.strstart-1]))&&N(e,!1),e.strstart++,e.lookahead--,0===e.strm.avail_out)return A}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(n=u._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function M(e,t,r,n,i){this.good_length=e,this.max_lazy=t,this.nice_length=r,this.max_chain=n,this.func=i}function H(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new c.Buf16(2*w),this.dyn_dtree=new c.Buf16(2*(2*a+1)),this.bl_tree=new c.Buf16(2*(2*o+1)),D(this.dyn_ltree),D(this.dyn_dtree),D(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new c.Buf16(k+1),this.heap=new c.Buf16(2*s+1),D(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new c.Buf16(2*s+1),D(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function G(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=i,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?C:E,e.adler=2===t.wrap?0:1,t.last_flush=l,u._tr_init(t),m):R(e,_)}function K(e){var t=G(e);return t===m&&function(e){e.window_size=2*e.w_size,D(e.head),e.max_lazy_match=h[e.level].max_lazy,e.good_match=h[e.level].good_length,e.nice_match=h[e.level].nice_length,e.max_chain_length=h[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=x-1,e.match_available=0,e.ins_h=0}(e.state),t}function Y(e,t,r,n,i,s){if(!e)return _;var a=1;if(t===g&&(t=6),n<0?(a=0,n=-n):15<n&&(a=2,n-=16),i<1||y<i||r!==v||n<8||15<n||t<0||9<t||s<0||b<s)return R(e,_);8===n&&(n=9);var o=new H;return(e.state=o).strm=e,o.wrap=a,o.gzhead=null,o.w_bits=n,o.w_size=1<<o.w_bits,o.w_mask=o.w_size-1,o.hash_bits=i+7,o.hash_size=1<<o.hash_bits,o.hash_mask=o.hash_size-1,o.hash_shift=~~((o.hash_bits+x-1)/x),o.window=new c.Buf8(2*o.w_size),o.head=new c.Buf16(o.hash_size),o.prev=new c.Buf16(o.w_size),o.lit_bufsize=1<<i+6,o.pending_buf_size=4*o.lit_bufsize,o.pending_buf=new c.Buf8(o.pending_buf_size),o.d_buf=1*o.lit_bufsize,o.l_buf=3*o.lit_bufsize,o.level=t,o.strategy=s,o.method=r,K(e)}h=[new M(0,0,0,0,function(e,t){var r=65535;for(r>e.pending_buf_size-5&&(r=e.pending_buf_size-5);;){if(e.lookahead<=1){if(j(e),0===e.lookahead&&t===l)return A;if(0===e.lookahead)break}e.strstart+=e.lookahead,e.lookahead=0;var n=e.block_start+r;if((0===e.strstart||e.strstart>=n)&&(e.lookahead=e.strstart-n,e.strstart=n,N(e,!1),0===e.strm.avail_out))return A;if(e.strstart-e.block_start>=e.w_size-z&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):(e.strstart>e.block_start&&(N(e,!1),e.strm.avail_out),A)}),new M(4,4,8,4,Z),new M(4,5,16,8,Z),new M(4,6,32,32,Z),new M(4,4,16,16,W),new M(8,16,32,32,W),new M(8,16,128,128,W),new M(8,32,128,256,W),new M(32,128,258,1024,W),new M(32,258,258,4096,W)],r.deflateInit=function(e,t){return Y(e,t,v,15,8,0)},r.deflateInit2=Y,r.deflateReset=K,r.deflateResetKeep=G,r.deflateSetHeader=function(e,t){return e&&e.state?2!==e.state.wrap?_:(e.state.gzhead=t,m):_},r.deflate=function(e,t){var r,n,i,s;if(!e||!e.state||5<t||t<0)return e?R(e,_):_;if(n=e.state,!e.output||!e.input&&0!==e.avail_in||666===n.status&&t!==f)return R(e,0===e.avail_out?-5:_);if(n.strm=e,r=n.last_flush,n.last_flush=t,n.status===C)if(2===n.wrap)e.adler=0,U(n,31),U(n,139),U(n,8),n.gzhead?(U(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),U(n,255&n.gzhead.time),U(n,n.gzhead.time>>8&255),U(n,n.gzhead.time>>16&255),U(n,n.gzhead.time>>24&255),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,255&n.gzhead.os),n.gzhead.extra&&n.gzhead.extra.length&&(U(n,255&n.gzhead.extra.length),U(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(e.adler=p(e.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=69):(U(n,0),U(n,0),U(n,0),U(n,0),U(n,0),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,3),n.status=E);else{var a=v+(n.w_bits-8<<4)<<8;a|=(2<=n.strategy||n.level<2?0:n.level<6?1:6===n.level?2:3)<<6,0!==n.strstart&&(a|=32),a+=31-a%31,n.status=E,P(n,a),0!==n.strstart&&(P(n,e.adler>>>16),P(n,65535&e.adler)),e.adler=1}if(69===n.status)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(65535&n.gzhead.extra.length)&&(n.pending!==n.pending_buf_size||(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending!==n.pending_buf_size));)U(n,255&n.gzhead.extra[n.gzindex]),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=73)}else n.status=73;if(73===n.status)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.name.length?255&n.gzhead.name.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.gzindex=0,n.status=91)}else n.status=91;if(91===n.status)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.comment.length?255&n.gzhead.comment.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.status=103)}else n.status=103;if(103===n.status&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&F(e),n.pending+2<=n.pending_buf_size&&(U(n,255&e.adler),U(n,e.adler>>8&255),e.adler=0,n.status=E)):n.status=E),0!==n.pending){if(F(e),0===e.avail_out)return n.last_flush=-1,m}else if(0===e.avail_in&&T(t)<=T(r)&&t!==f)return R(e,-5);if(666===n.status&&0!==e.avail_in)return R(e,-5);if(0!==e.avail_in||0!==n.lookahead||t!==l&&666!==n.status){var o=2===n.strategy?function(e,t){for(var r;;){if(0===e.lookahead&&(j(e),0===e.lookahead)){if(t===l)return A;break}if(e.match_length=0,r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):3===n.strategy?function(e,t){for(var r,n,i,s,a=e.window;;){if(e.lookahead<=S){if(j(e),e.lookahead<=S&&t===l)return A;if(0===e.lookahead)break}if(e.match_length=0,e.lookahead>=x&&0<e.strstart&&(n=a[i=e.strstart-1])===a[++i]&&n===a[++i]&&n===a[++i]){s=e.strstart+S;do{}while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<s);e.match_length=S-(s-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=x?(r=u._tr_tally(e,1,e.match_length-x),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):h[n.level].func(n,t);if(o!==O&&o!==B||(n.status=666),o===A||o===O)return 0===e.avail_out&&(n.last_flush=-1),m;if(o===I&&(1===t?u._tr_align(n):5!==t&&(u._tr_stored_block(n,0,0,!1),3===t&&(D(n.head),0===n.lookahead&&(n.strstart=0,n.block_start=0,n.insert=0))),F(e),0===e.avail_out))return n.last_flush=-1,m}return t!==f?m:n.wrap<=0?1:(2===n.wrap?(U(n,255&e.adler),U(n,e.adler>>8&255),U(n,e.adler>>16&255),U(n,e.adler>>24&255),U(n,255&e.total_in),U(n,e.total_in>>8&255),U(n,e.total_in>>16&255),U(n,e.total_in>>24&255)):(P(n,e.adler>>>16),P(n,65535&e.adler)),F(e),0<n.wrap&&(n.wrap=-n.wrap),0!==n.pending?m:1)},r.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==C&&69!==t&&73!==t&&91!==t&&103!==t&&t!==E&&666!==t?R(e,_):(e.state=null,t===E?R(e,-3):m):_},r.deflateSetDictionary=function(e,t){var r,n,i,s,a,o,h,u,l=t.length;if(!e||!e.state)return _;if(2===(s=(r=e.state).wrap)||1===s&&r.status!==C||r.lookahead)return _;for(1===s&&(e.adler=d(e.adler,t,l,0)),r.wrap=0,l>=r.w_size&&(0===s&&(D(r.head),r.strstart=0,r.block_start=0,r.insert=0),u=new c.Buf8(r.w_size),c.arraySet(u,t,l-r.w_size,r.w_size,0),t=u,l=r.w_size),a=e.avail_in,o=e.next_in,h=e.input,e.avail_in=l,e.next_in=0,e.input=t,j(r);r.lookahead>=x;){for(n=r.strstart,i=r.lookahead-(x-1);r.ins_h=(r.ins_h<<r.hash_shift^r.window[n+x-1])&r.hash_mask,r.prev[n&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=n,n++,--i;);r.strstart=n,r.lookahead=x-1,j(r)}return r.strstart+=r.lookahead,r.block_start=r.strstart,r.insert=r.lookahead,r.lookahead=0,r.match_length=r.prev_length=x-1,r.match_available=0,e.next_in=o,e.input=h,e.avail_in=a,r.wrap=s,m},r.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,r){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,t,r){"use strict";t.exports=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C;r=e.state,n=e.next_in,z=e.input,i=n+(e.avail_in-5),s=e.next_out,C=e.output,a=s-(t-e.avail_out),o=s+(e.avail_out-257),h=r.dmax,u=r.wsize,l=r.whave,f=r.wnext,c=r.window,d=r.hold,p=r.bits,m=r.lencode,_=r.distcode,g=(1<<r.lenbits)-1,b=(1<<r.distbits)-1;e:do{p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=m[d&g];t:for(;;){if(d>>>=y=v>>>24,p-=y,0===(y=v>>>16&255))C[s++]=65535&v;else{if(!(16&y)){if(0==(64&y)){v=m[(65535&v)+(d&(1<<y)-1)];continue t}if(32&y){r.mode=12;break e}e.msg="invalid literal/length code",r.mode=30;break e}w=65535&v,(y&=15)&&(p<y&&(d+=z[n++]<<p,p+=8),w+=d&(1<<y)-1,d>>>=y,p-=y),p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=_[d&b];r:for(;;){if(d>>>=y=v>>>24,p-=y,!(16&(y=v>>>16&255))){if(0==(64&y)){v=_[(65535&v)+(d&(1<<y)-1)];continue r}e.msg="invalid distance code",r.mode=30;break e}if(k=65535&v,p<(y&=15)&&(d+=z[n++]<<p,(p+=8)<y&&(d+=z[n++]<<p,p+=8)),h<(k+=d&(1<<y)-1)){e.msg="invalid distance too far back",r.mode=30;break e}if(d>>>=y,p-=y,(y=s-a)<k){if(l<(y=k-y)&&r.sane){e.msg="invalid distance too far back",r.mode=30;break e}if(S=c,(x=0)===f){if(x+=u-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}}else if(f<y){if(x+=u+f-y,(y-=f)<w){for(w-=y;C[s++]=c[x++],--y;);if(x=0,f<w){for(w-=y=f;C[s++]=c[x++],--y;);x=s-k,S=C}}}else if(x+=f-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}for(;2<w;)C[s++]=S[x++],C[s++]=S[x++],C[s++]=S[x++],w-=3;w&&(C[s++]=S[x++],1<w&&(C[s++]=S[x++]))}else{for(x=s-k;C[s++]=C[x++],C[s++]=C[x++],C[s++]=C[x++],2<(w-=3););w&&(C[s++]=C[x++],1<w&&(C[s++]=C[x++]))}break}}break}}while(n<i&&s<o);n-=w=p>>3,d&=(1<<(p-=w<<3))-1,e.next_in=n,e.next_out=s,e.avail_in=n<i?i-n+5:5-(n-i),e.avail_out=s<o?o-s+257:257-(s-o),r.hold=d,r.bits=p}},{}],49:[function(e,t,r){"use strict";var I=e("../utils/common"),O=e("./adler32"),B=e("./crc32"),R=e("./inffast"),T=e("./inftrees"),D=1,F=2,N=0,U=-2,P=1,n=852,i=592;function L(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function s(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new I.Buf16(320),this.work=new I.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function a(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg="",t.wrap&&(e.adler=1&t.wrap),t.mode=P,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new I.Buf32(n),t.distcode=t.distdyn=new I.Buf32(i),t.sane=1,t.back=-1,N):U}function o(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,a(e)):U}function h(e,t){var r,n;return e&&e.state?(n=e.state,t<0?(r=0,t=-t):(r=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?U:(null!==n.window&&n.wbits!==t&&(n.window=null),n.wrap=r,n.wbits=t,o(e))):U}function u(e,t){var r,n;return e?(n=new s,(e.state=n).window=null,(r=h(e,t))!==N&&(e.state=null),r):U}var l,f,c=!0;function j(e){if(c){var t;for(l=new I.Buf32(512),f=new I.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(T(D,e.lens,0,288,l,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;T(F,e.lens,0,32,f,0,e.work,{bits:5}),c=!1}e.lencode=l,e.lenbits=9,e.distcode=f,e.distbits=5}function Z(e,t,r,n){var i,s=e.state;return null===s.window&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0,s.window=new I.Buf8(s.wsize)),n>=s.wsize?(I.arraySet(s.window,t,r-s.wsize,s.wsize,0),s.wnext=0,s.whave=s.wsize):(n<(i=s.wsize-s.wnext)&&(i=n),I.arraySet(s.window,t,r-n,i,s.wnext),(n-=i)?(I.arraySet(s.window,t,r-n,n,0),s.wnext=n,s.whave=s.wsize):(s.wnext+=i,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=i))),0}r.inflateReset=o,r.inflateReset2=h,r.inflateResetKeep=a,r.inflateInit=function(e){return u(e,15)},r.inflateInit2=u,r.inflate=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C=0,E=new I.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&0!==e.avail_in)return U;12===(r=e.state).mode&&(r.mode=13),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,f=o,c=h,x=N;e:for(;;)switch(r.mode){case P:if(0===r.wrap){r.mode=13;break}for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(2&r.wrap&&35615===u){E[r.check=0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0),l=u=0,r.mode=2;break}if(r.flags=0,r.head&&(r.head.done=!1),!(1&r.wrap)||(((255&u)<<8)+(u>>8))%31){e.msg="incorrect header check",r.mode=30;break}if(8!=(15&u)){e.msg="unknown compression method",r.mode=30;break}if(l-=4,k=8+(15&(u>>>=4)),0===r.wbits)r.wbits=k;else if(k>r.wbits){e.msg="invalid window size",r.mode=30;break}r.dmax=1<<k,e.adler=r.check=1,r.mode=512&u?10:12,l=u=0;break;case 2:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.flags=u,8!=(255&r.flags)){e.msg="unknown compression method",r.mode=30;break}if(57344&r.flags){e.msg="unknown header flags set",r.mode=30;break}r.head&&(r.head.text=u>>8&1),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=3;case 3:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.time=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,E[2]=u>>>16&255,E[3]=u>>>24&255,r.check=B(r.check,E,4,0)),l=u=0,r.mode=4;case 4:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.xflags=255&u,r.head.os=u>>8),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=5;case 5:if(1024&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length=u,r.head&&(r.head.extra_len=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0}else r.head&&(r.head.extra=null);r.mode=6;case 6:if(1024&r.flags&&(o<(d=r.length)&&(d=o),d&&(r.head&&(k=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),I.arraySet(r.head.extra,n,s,d,k)),512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,r.length-=d),r.length))break e;r.length=0,r.mode=7;case 7:if(2048&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.name+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=8;case 8:if(4096&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.comment+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.comment=null);r.mode=9;case 9:if(512&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(65535&r.check)){e.msg="header crc mismatch",r.mode=30;break}l=u=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),e.adler=r.check=0,r.mode=12;break;case 10:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}e.adler=r.check=L(u),l=u=0,r.mode=11;case 11:if(0===r.havedict)return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,2;e.adler=r.check=1,r.mode=12;case 12:if(5===t||6===t)break e;case 13:if(r.last){u>>>=7&l,l-=7&l,r.mode=27;break}for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}switch(r.last=1&u,l-=1,3&(u>>>=1)){case 0:r.mode=14;break;case 1:if(j(r),r.mode=20,6!==t)break;u>>>=2,l-=2;break e;case 2:r.mode=17;break;case 3:e.msg="invalid block type",r.mode=30}u>>>=2,l-=2;break;case 14:for(u>>>=7&l,l-=7&l;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if((65535&u)!=(u>>>16^65535)){e.msg="invalid stored block lengths",r.mode=30;break}if(r.length=65535&u,l=u=0,r.mode=15,6===t)break e;case 15:r.mode=16;case 16:if(d=r.length){if(o<d&&(d=o),h<d&&(d=h),0===d)break e;I.arraySet(i,n,s,d,a),o-=d,s+=d,h-=d,a+=d,r.length-=d;break}r.mode=12;break;case 17:for(;l<14;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.nlen=257+(31&u),u>>>=5,l-=5,r.ndist=1+(31&u),u>>>=5,l-=5,r.ncode=4+(15&u),u>>>=4,l-=4,286<r.nlen||30<r.ndist){e.msg="too many length or distance symbols",r.mode=30;break}r.have=0,r.mode=18;case 18:for(;r.have<r.ncode;){for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.lens[A[r.have++]]=7&u,u>>>=3,l-=3}for(;r.have<19;)r.lens[A[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,S={bits:r.lenbits},x=T(0,r.lens,0,19,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid code lengths set",r.mode=30;break}r.have=0,r.mode=19;case 19:for(;r.have<r.nlen+r.ndist;){for(;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(b<16)u>>>=_,l-=_,r.lens[r.have++]=b;else{if(16===b){for(z=_+2;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u>>>=_,l-=_,0===r.have){e.msg="invalid bit length repeat",r.mode=30;break}k=r.lens[r.have-1],d=3+(3&u),u>>>=2,l-=2}else if(17===b){for(z=_+3;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=3+(7&(u>>>=_)),u>>>=3,l-=3}else{for(z=_+7;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=11+(127&(u>>>=_)),u>>>=7,l-=7}if(r.have+d>r.nlen+r.ndist){e.msg="invalid bit length repeat",r.mode=30;break}for(;d--;)r.lens[r.have++]=k}}if(30===r.mode)break;if(0===r.lens[256]){e.msg="invalid code -- missing end-of-block",r.mode=30;break}if(r.lenbits=9,S={bits:r.lenbits},x=T(D,r.lens,0,r.nlen,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid literal/lengths set",r.mode=30;break}if(r.distbits=6,r.distcode=r.distdyn,S={bits:r.distbits},x=T(F,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,S),r.distbits=S.bits,x){e.msg="invalid distances set",r.mode=30;break}if(r.mode=20,6===t)break e;case 20:r.mode=21;case 21:if(6<=o&&258<=h){e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,R(e,c),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,12===r.mode&&(r.back=-1);break}for(r.back=0;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(g&&0==(240&g)){for(v=_,y=g,w=b;g=(C=r.lencode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,r.length=b,0===g){r.mode=26;break}if(32&g){r.back=-1,r.mode=12;break}if(64&g){e.msg="invalid literal/length code",r.mode=30;break}r.extra=15&g,r.mode=22;case 22:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=23;case 23:for(;g=(C=r.distcode[u&(1<<r.distbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(0==(240&g)){for(v=_,y=g,w=b;g=(C=r.distcode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,64&g){e.msg="invalid distance code",r.mode=30;break}r.offset=b,r.extra=15&g,r.mode=24;case 24:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.offset+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){e.msg="invalid distance too far back",r.mode=30;break}r.mode=25;case 25:if(0===h)break e;if(d=c-h,r.offset>d){if((d=r.offset-d)>r.whave&&r.sane){e.msg="invalid distance too far back",r.mode=30;break}p=d>r.wnext?(d-=r.wnext,r.wsize-d):r.wnext-d,d>r.length&&(d=r.length),m=r.window}else m=i,p=a-r.offset,d=r.length;for(h<d&&(d=h),h-=d,r.length-=d;i[a++]=m[p++],--d;);0===r.length&&(r.mode=21);break;case 26:if(0===h)break e;i[a++]=r.length,h--,r.mode=21;break;case 27:if(r.wrap){for(;l<32;){if(0===o)break e;o--,u|=n[s++]<<l,l+=8}if(c-=h,e.total_out+=c,r.total+=c,c&&(e.adler=r.check=r.flags?B(r.check,i,c,a-c):O(r.check,i,c,a-c)),c=h,(r.flags?u:L(u))!==r.check){e.msg="incorrect data check",r.mode=30;break}l=u=0}r.mode=28;case 28:if(r.wrap&&r.flags){for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(4294967295&r.total)){e.msg="incorrect length check",r.mode=30;break}l=u=0}r.mode=29;case 29:x=1;break e;case 30:x=-3;break e;case 31:return-4;case 32:default:return U}return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,(r.wsize||c!==e.avail_out&&r.mode<30&&(r.mode<27||4!==t))&&Z(e,e.output,e.next_out,c-e.avail_out)?(r.mode=31,-4):(f-=e.avail_in,c-=e.avail_out,e.total_in+=f,e.total_out+=c,r.total+=c,r.wrap&&c&&(e.adler=r.check=r.flags?B(r.check,i,c,e.next_out-c):O(r.check,i,c,e.next_out-c)),e.data_type=r.bits+(r.last?64:0)+(12===r.mode?128:0)+(20===r.mode||15===r.mode?256:0),(0==f&&0===c||4===t)&&x===N&&(x=-5),x)},r.inflateEnd=function(e){if(!e||!e.state)return U;var t=e.state;return t.window&&(t.window=null),e.state=null,N},r.inflateGetHeader=function(e,t){var r;return e&&e.state?0==(2&(r=e.state).wrap)?U:((r.head=t).done=!1,N):U},r.inflateSetDictionary=function(e,t){var r,n=t.length;return e&&e.state?0!==(r=e.state).wrap&&11!==r.mode?U:11===r.mode&&O(1,t,n,0)!==r.check?-3:Z(e,t,n,n)?(r.mode=31,-4):(r.havedict=1,N):U},r.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,r){"use strict";var D=e("../utils/common"),F=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],N=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],U=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],P=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,r,n,i,s,a,o){var h,u,l,f,c,d,p,m,_,g=o.bits,b=0,v=0,y=0,w=0,k=0,x=0,S=0,z=0,C=0,E=0,A=null,I=0,O=new D.Buf16(16),B=new D.Buf16(16),R=null,T=0;for(b=0;b<=15;b++)O[b]=0;for(v=0;v<n;v++)O[t[r+v]]++;for(k=g,w=15;1<=w&&0===O[w];w--);if(w<k&&(k=w),0===w)return i[s++]=20971520,i[s++]=20971520,o.bits=1,0;for(y=1;y<w&&0===O[y];y++);for(k<y&&(k=y),b=z=1;b<=15;b++)if(z<<=1,(z-=O[b])<0)return-1;if(0<z&&(0===e||1!==w))return-1;for(B[1]=0,b=1;b<15;b++)B[b+1]=B[b]+O[b];for(v=0;v<n;v++)0!==t[r+v]&&(a[B[t[r+v]]++]=v);if(d=0===e?(A=R=a,19):1===e?(A=F,I-=257,R=N,T-=257,256):(A=U,R=P,-1),b=y,c=s,S=v=E=0,l=-1,f=(C=1<<(x=k))-1,1===e&&852<C||2===e&&592<C)return 1;for(;;){for(p=b-S,_=a[v]<d?(m=0,a[v]):a[v]>d?(m=R[T+a[v]],A[I+a[v]]):(m=96,0),h=1<<b-S,y=u=1<<x;i[c+(E>>S)+(u-=h)]=p<<24|m<<16|_|0,0!==u;);for(h=1<<b-1;E&h;)h>>=1;if(0!==h?(E&=h-1,E+=h):E=0,v++,0==--O[b]){if(b===w)break;b=t[r+a[v]]}if(k<b&&(E&f)!==l){for(0===S&&(S=k),c+=y,z=1<<(x=b-S);x+S<w&&!((z-=O[x+S])<=0);)x++,z<<=1;if(C+=1<<x,1===e&&852<C||2===e&&592<C)return 1;i[l=E&f]=k<<24|x<<16|c-s|0}}return 0!==E&&(i[c+E]=b-S<<24|64<<16|0),o.bits=k,0}},{"../utils/common":41}],51:[function(e,t,r){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,t,r){"use strict";var i=e("../utils/common"),o=0,h=1;function n(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,a=29,u=256,l=u+1+a,f=30,c=19,_=2*l+1,g=15,d=16,p=7,m=256,b=16,v=17,y=18,w=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],k=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],x=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],S=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],z=new Array(2*(l+2));n(z);var C=new Array(2*f);n(C);var E=new Array(512);n(E);var A=new Array(256);n(A);var I=new Array(a);n(I);var O,B,R,T=new Array(f);function D(e,t,r,n,i){this.static_tree=e,this.extra_bits=t,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=e&&e.length}function F(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function N(e){return e<256?E[e]:E[256+(e>>>7)]}function U(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function P(e,t,r){e.bi_valid>d-r?(e.bi_buf|=t<<e.bi_valid&65535,U(e,e.bi_buf),e.bi_buf=t>>d-e.bi_valid,e.bi_valid+=r-d):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=r)}function L(e,t,r){P(e,r[2*t],r[2*t+1])}function j(e,t){for(var r=0;r|=1&e,e>>>=1,r<<=1,0<--t;);return r>>>1}function Z(e,t,r){var n,i,s=new Array(g+1),a=0;for(n=1;n<=g;n++)s[n]=a=a+r[n-1]<<1;for(i=0;i<=t;i++){var o=e[2*i+1];0!==o&&(e[2*i]=j(s[o]++,o))}}function W(e){var t;for(t=0;t<l;t++)e.dyn_ltree[2*t]=0;for(t=0;t<f;t++)e.dyn_dtree[2*t]=0;for(t=0;t<c;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*m]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function M(e){8<e.bi_valid?U(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function H(e,t,r,n){var i=2*t,s=2*r;return e[i]<e[s]||e[i]===e[s]&&n[t]<=n[r]}function G(e,t,r){for(var n=e.heap[r],i=r<<1;i<=e.heap_len&&(i<e.heap_len&&H(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!H(t,n,e.heap[i],e.depth));)e.heap[r]=e.heap[i],r=i,i<<=1;e.heap[r]=n}function K(e,t,r){var n,i,s,a,o=0;if(0!==e.last_lit)for(;n=e.pending_buf[e.d_buf+2*o]<<8|e.pending_buf[e.d_buf+2*o+1],i=e.pending_buf[e.l_buf+o],o++,0===n?L(e,i,t):(L(e,(s=A[i])+u+1,t),0!==(a=w[s])&&P(e,i-=I[s],a),L(e,s=N(--n),r),0!==(a=k[s])&&P(e,n-=T[s],a)),o<e.last_lit;);L(e,m,t)}function Y(e,t){var r,n,i,s=t.dyn_tree,a=t.stat_desc.static_tree,o=t.stat_desc.has_stree,h=t.stat_desc.elems,u=-1;for(e.heap_len=0,e.heap_max=_,r=0;r<h;r++)0!==s[2*r]?(e.heap[++e.heap_len]=u=r,e.depth[r]=0):s[2*r+1]=0;for(;e.heap_len<2;)s[2*(i=e.heap[++e.heap_len]=u<2?++u:0)]=1,e.depth[i]=0,e.opt_len--,o&&(e.static_len-=a[2*i+1]);for(t.max_code=u,r=e.heap_len>>1;1<=r;r--)G(e,s,r);for(i=h;r=e.heap[1],e.heap[1]=e.heap[e.heap_len--],G(e,s,1),n=e.heap[1],e.heap[--e.heap_max]=r,e.heap[--e.heap_max]=n,s[2*i]=s[2*r]+s[2*n],e.depth[i]=(e.depth[r]>=e.depth[n]?e.depth[r]:e.depth[n])+1,s[2*r+1]=s[2*n+1]=i,e.heap[1]=i++,G(e,s,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var r,n,i,s,a,o,h=t.dyn_tree,u=t.max_code,l=t.stat_desc.static_tree,f=t.stat_desc.has_stree,c=t.stat_desc.extra_bits,d=t.stat_desc.extra_base,p=t.stat_desc.max_length,m=0;for(s=0;s<=g;s++)e.bl_count[s]=0;for(h[2*e.heap[e.heap_max]+1]=0,r=e.heap_max+1;r<_;r++)p<(s=h[2*h[2*(n=e.heap[r])+1]+1]+1)&&(s=p,m++),h[2*n+1]=s,u<n||(e.bl_count[s]++,a=0,d<=n&&(a=c[n-d]),o=h[2*n],e.opt_len+=o*(s+a),f&&(e.static_len+=o*(l[2*n+1]+a)));if(0!==m){do{for(s=p-1;0===e.bl_count[s];)s--;e.bl_count[s]--,e.bl_count[s+1]+=2,e.bl_count[p]--,m-=2}while(0<m);for(s=p;0!==s;s--)for(n=e.bl_count[s];0!==n;)u<(i=e.heap[--r])||(h[2*i+1]!==s&&(e.opt_len+=(s-h[2*i+1])*h[2*i],h[2*i+1]=s),n--)}}(e,t),Z(s,u,e.bl_count)}function X(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),t[2*(r+1)+1]=65535,n=0;n<=r;n++)i=a,a=t[2*(n+1)+1],++o<h&&i===a||(o<u?e.bl_tree[2*i]+=o:0!==i?(i!==s&&e.bl_tree[2*i]++,e.bl_tree[2*b]++):o<=10?e.bl_tree[2*v]++:e.bl_tree[2*y]++,s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4))}function V(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),n=0;n<=r;n++)if(i=a,a=t[2*(n+1)+1],!(++o<h&&i===a)){if(o<u)for(;L(e,i,e.bl_tree),0!=--o;);else 0!==i?(i!==s&&(L(e,i,e.bl_tree),o--),L(e,b,e.bl_tree),P(e,o-3,2)):o<=10?(L(e,v,e.bl_tree),P(e,o-3,3)):(L(e,y,e.bl_tree),P(e,o-11,7));s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4)}}n(T);var q=!1;function J(e,t,r,n){P(e,(s<<1)+(n?1:0),3),function(e,t,r,n){M(e),n&&(U(e,r),U(e,~r)),i.arraySet(e.pending_buf,e.window,t,r,e.pending),e.pending+=r}(e,t,r,!0)}r._tr_init=function(e){q||(function(){var e,t,r,n,i,s=new Array(g+1);for(n=r=0;n<a-1;n++)for(I[n]=r,e=0;e<1<<w[n];e++)A[r++]=n;for(A[r-1]=n,n=i=0;n<16;n++)for(T[n]=i,e=0;e<1<<k[n];e++)E[i++]=n;for(i>>=7;n<f;n++)for(T[n]=i<<7,e=0;e<1<<k[n]-7;e++)E[256+i++]=n;for(t=0;t<=g;t++)s[t]=0;for(e=0;e<=143;)z[2*e+1]=8,e++,s[8]++;for(;e<=255;)z[2*e+1]=9,e++,s[9]++;for(;e<=279;)z[2*e+1]=7,e++,s[7]++;for(;e<=287;)z[2*e+1]=8,e++,s[8]++;for(Z(z,l+1,s),e=0;e<f;e++)C[2*e+1]=5,C[2*e]=j(e,5);O=new D(z,w,u+1,l,g),B=new D(C,k,0,f,g),R=new D(new Array(0),x,0,c,p)}(),q=!0),e.l_desc=new F(e.dyn_ltree,O),e.d_desc=new F(e.dyn_dtree,B),e.bl_desc=new F(e.bl_tree,R),e.bi_buf=0,e.bi_valid=0,W(e)},r._tr_stored_block=J,r._tr_flush_block=function(e,t,r,n){var i,s,a=0;0<e.level?(2===e.strm.data_type&&(e.strm.data_type=function(e){var t,r=4093624447;for(t=0;t<=31;t++,r>>>=1)if(1&r&&0!==e.dyn_ltree[2*t])return o;if(0!==e.dyn_ltree[18]||0!==e.dyn_ltree[20]||0!==e.dyn_ltree[26])return h;for(t=32;t<u;t++)if(0!==e.dyn_ltree[2*t])return h;return o}(e)),Y(e,e.l_desc),Y(e,e.d_desc),a=function(e){var t;for(X(e,e.dyn_ltree,e.l_desc.max_code),X(e,e.dyn_dtree,e.d_desc.max_code),Y(e,e.bl_desc),t=c-1;3<=t&&0===e.bl_tree[2*S[t]+1];t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),i=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=i&&(i=s)):i=s=r+5,r+4<=i&&-1!==t?J(e,t,r,n):4===e.strategy||s===i?(P(e,2+(n?1:0),3),K(e,z,C)):(P(e,4+(n?1:0),3),function(e,t,r,n){var i;for(P(e,t-257,5),P(e,r-1,5),P(e,n-4,4),i=0;i<n;i++)P(e,e.bl_tree[2*S[i]+1],3);V(e,e.dyn_ltree,t-1),V(e,e.dyn_dtree,r-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,a+1),K(e,e.dyn_ltree,e.dyn_dtree)),W(e),n&&M(e)},r._tr_tally=function(e,t,r){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&r,e.last_lit++,0===t?e.dyn_ltree[2*r]++:(e.matches++,t--,e.dyn_ltree[2*(A[r]+u+1)]++,e.dyn_dtree[2*N(t)]++),e.last_lit===e.lit_bufsize-1},r._tr_align=function(e){P(e,2,3),L(e,m,z),function(e){16===e.bi_valid?(U(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,r){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,r){(function(e){!function(r,n){"use strict";if(!r.setImmediate){var i,s,t,a,o=1,h={},u=!1,l=r.document,e=Object.getPrototypeOf&&Object.getPrototypeOf(r);e=e&&e.setTimeout?e:r,i="[object process]"==={}.toString.call(r.process)?function(e){process.nextTick(function(){c(e)})}:function(){if(r.postMessage&&!r.importScripts){var e=!0,t=r.onmessage;return r.onmessage=function(){e=!1},r.postMessage("","*"),r.onmessage=t,e}}()?(a="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",d,!1):r.attachEvent("onmessage",d),function(e){r.postMessage(a+e,"*")}):r.MessageChannel?((t=new MessageChannel).port1.onmessage=function(e){c(e.data)},function(e){t.port2.postMessage(e)}):l&&"onreadystatechange"in l.createElement("script")?(s=l.documentElement,function(e){var t=l.createElement("script");t.onreadystatechange=function(){c(e),t.onreadystatechange=null,s.removeChild(t),t=null},s.appendChild(t)}):function(e){setTimeout(c,0,e)},e.setImmediate=function(e){"function"!=typeof e&&(e=new Function(""+e));for(var t=new Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];var n={callback:e,args:t};return h[o]=n,i(o),o++},e.clearImmediate=f}function f(e){delete h[e]}function c(e){if(u)setTimeout(c,0,e);else{var t=h[e];if(t){u=!0;try{!function(e){var t=e.callback,r=e.args;switch(r.length){case 0:t();break;case 1:t(r[0]);break;case 2:t(r[0],r[1]);break;case 3:t(r[0],r[1],r[2]);break;default:t.apply(n,r)}}(t)}finally{f(e),u=!1}}}}function d(e){e.source===r&&"string"==typeof e.data&&0===e.data.indexOf(a)&&c(+e.data.slice(a.length))}}("undefined"==typeof self?void 0===e?this:e:self)}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}]},{},[10])(10)});
    return module.exports;
  })();
  const P = window.parent;
  const PD = P.document;
  // 设置键和图片库使用同名命名空间，区别于旧浏览器快照。
  const STORAGE_KEY = 'zhenxin.wardrobe';
  const DEFAULT_WARDROBE_ID = 'wb-main';
  const WARDROBE_GROUP_LABEL = '组合衣柜';
  const HTTP_IMAGE_PREFIX = /^https?:\/\//i;
  const ITEM_OWNER_LABELS = new Map([['User', 'USER 玩家'], ['Char', 'Char 角色'], ['both', '双人通用']]);
  const EQUIPPED_FIELDS = { user: 'equippedUser', char: 'equippedChar' };
  // 存档和表单共享稳定键，界面文案调整时无需改写存档。
  const SEND_POSITIONS = [['system_end', '系统提示末尾'], ['context_end', '上下文末尾'], ['user_end', '用户消息末尾']];
  const SEND_CONTENT_TYPES = [['text', '仅文字描述'], ['image', '仅图片'], ['text_image', '文字＋图片']];
  const SEND_EXTRA_API_MODES = [['extra_api', '额外 API 选装'], ['wardrobe_pinned', '衣柜指定选装'], ['off', '关闭']];
  const FAB_SIZE_MIN = 32;
  const FAB_SIZE_MAX = 96;
  const CATEGORIES = [
    { name: '日常便装', dot: '#a1a1aa' },
    { name: '正装礼服', dot: '#60a5fa' },
    { name: '职业制服', dot: '#34d399' },
    { name: '居家睡衣', dot: '#f472b6' },
    { name: '鞋履袜品', dot: '#fbbf24' },
    { name: '配饰小物', dot: '#c084fc' },
  ];
  const BUILTIN_CATEGORY_NAMES = new Set(CATEGORIES.map(({ name }) => name));
  // 单品部位与搭配台的八个默认槽位各自有固定键和用途。
  const PART_CATEGORIES = [
    ['inner', '内衣'], ['top', '上装'], ['bottom', '下装'], ['dress', '连身'],
    ['outer', '外套'], ['socks', '袜品'], ['shoes', '鞋履'], ['head', '头部'],
    ['neck', '颈部'], ['hand', '手部'], ['waist', '腰部'], ['accessory', '配饰'],
  ].map(([id, name], index) => ({ id, name, dot: CATEGORIES[index % CATEGORIES.length].dot }));
  const PART_LABELS = new Map(PART_CATEGORIES.map(({ id, name }) => [id, name]));
  const RESERVED_WEAR_SLOTS = new Set(['pending']);

  /** @param {string} slot 已保存的部位键。 @returns {string} 界面部位名称。 */
  const wearSlotLabel = slot => PART_LABELS.get(slot) ?? (slot === 'pending' ? '待整理' : slot);
  // 「无」沿用存档中的 null，在按钮属性中用空字符串表示。「全部」按钮省略该属性。
  const NO_RATING_LABEL = '无';
  // 表单默认值独立于选项顺序，便于将「无」放在第一位。
  const DEFAULT_FORM_RATING = 'SFW';
  const RATINGS = [
    { key: null, dot: 'var(--z500)', label: NO_RATING_LABEL },
    { key: 'SFW', dot: '#34d399', label: 'SFW' },
    { key: 'R15', dot: '#fbbf24', label: 'R15' },
    { key: 'R18', dot: '#fb7185', label: 'R18' },
  ];

  /** @param {string|null|undefined} rating 分级值或未启用筛选。 @returns {string|undefined} 按钮属性的选项值。 */
  const ratingOption = rating => rating === null ? '' : rating;

  /** @param {string|undefined} option 按钮属性的选项值。 @returns {string|null|undefined} 分级值，undefined 表示全部。 */
  const ratingFromOption = option => option === '' ? null : option;
  const VISION_STYLES = new Map([
    ['worldbook', '酒馆世界书 · 沉浸式穿戴状态描写'],
    ['moss', 'MOSS 中文生图提示词增强'],
    ['tags', 'NovelAI / SD 英文视觉特征 Tags'],
    ['item-description', '单品描述 Prompt'],
    ['outfit-description', '整套描述 Prompt'],
  ]);
  // 启停独立保存，开关时只写一个值，衣柜快照异常时也能恢复关闭状态。
  const ENABLED_KEY = 'zhenxin.wardrobe.enabled';

  const API_PRESET_PROTOCOLS = new Set(['openai', 'tavern', 'tavern_preset']);
  const OBJECT_CONSTRUCTOR_SOURCE = Function.prototype.toString.call(Object);

  /**
   * 为新建预设和存档缺值提供默认参数，已有的有效温度由存档读入。
   * @returns {object} 一份独立的 API 预设。
   */
  function createDefaultApiPreset() {
    return {
      id: 'preset-default', name: '默认 API 预设', protocol: 'openai', tavernPresetName: '',
      baseUrl: 'https://api.openai.com/v1', apiKey: '', model: 'gpt-4o-mini',
      temperature: 0.2, maxTokens: 65535, contextLength: 2000000, timeoutSec: 300,
    };
  }

  /**
   * 建立各设置面板的初始数据，默认数组和子对象由每份设置独立持有。
   * @returns {object} 可直接回填表单的完整设置。
   */
  function createDefaultSettings() {
    const preset = createDefaultApiPreset();
    return {
      apiPresets: [preset],
      sceneBindings: { selectPresetId: preset.id, visionPresetId: preset.id },
      send: {
        position: 'user_end', contentType: 'text', jailbreakPrompt: '', extraApiMode: 'off', historyDepth: 2,
        selectionPrompt: '请根据最近剧情语境与角色状态，从候选衣柜中为角色挑选最贴合当前场景的服饰，仅返回选中的服饰 ID 列表。',
      },
      storyTags: [{ start: '<2>', end: '</2>' }],
      roleTemplates: {
        userSingle: '{{user}} 当前穿着「{{name}}」：{{description}}',
        userWardrobe: '{{user}} 的当前穿搭：\n{{wardrobe}}',
        charSingle: '{{charName}} 当前穿着「{{name}}」：{{description}}',
        charWardrobe: '{{charName}} 的当前穿搭：\n{{wardrobe}}',
        imageSingle: '{{wearer}} 当前穿着「{{name}}」（{{description}}），参考图已附带。',
        imageWardrobe: '{{wearer}} 的当前穿搭（共 {{count}} 件）：\n{{wardrobe}}',
      },
      presetPrompts: {
        outfitDescription: '请根据提供的整套服饰参考图与单品信息，生成一段自然流畅、适合写入酒馆世界书的整体穿搭状态描写。',
        itemDescription: '请详细描述这件服饰的款式剪裁、材质纹理、配色细节与穿戴效果，用于角色状态描写。',
        mossDescription: '请提取该服饰的核心视觉元素，生成适合 MOSS 生图模型的中文提示词。',
        novelDescription: 'Extract visual clothing attributes from the garment and output comma-separated English Danbooru/NovelAI tags.',
      },
      privacy: { fabVisible: true, fabSize: 44, fabImage: '', blurR18: true, showTags: true },
      extraTopLevel: {},
    };
  }

  /**
   * 识别酒馆父窗口的普通对象，存档记录允许跨 iframe 传入。
   * @param {unknown} value 来自存档的值。
   * @returns {boolean} 是否是普通对象或无原型的字典。
   */
  function isSettingsRecord(value) {
    if (!value || typeof value !== 'object') return false;
    const prototype = Object.getPrototypeOf(value);
    if (prototype === null || prototype === Object.prototype) return true;
    return Object.hasOwn(prototype, 'constructor') && typeof prototype.constructor === 'function'
      && Function.prototype.toString.call(prototype.constructor) === OBJECT_CONSTRUCTOR_SOURCE;
  }

  /**
   * 保留字段已声明的原始类型，避免把字符串开关或数值提示词当作有效设置。
   * @param {unknown} value 存档提供的值。
   * @param {string|boolean} fallback 该字段的默认值。
   * @returns {string|boolean} 原值或同类型的默认值。
   */
  function readSettingValue(value, fallback) {
    return typeof value === typeof fallback ? value : fallback;
  }

  /**
   * 按界面选项的稳定键读入枚举，使可保存值与界面始终一致。
   * @param {unknown} value 存档提供的枚举值。
   * @param {string[][]} choices 稳定键和文案的对应关系。
   * @param {string} fallback 该字段的默认键。
   * @returns {string} 可在表单中选中的键。
   */
  function readSettingChoice(value, choices, fallback) {
    return choices.some(([key]) => key === value) ? value : fallback;
  }

  /**
   * 以默认文本定义字段白名单，保留用户已保存的空白与换行。
   * @param {unknown} raw 来自存档的模板组。
   * @param {object} defaults 默认文本及其字段名。
   * @returns {object} 补齐文本的模板组。
   */
  function readSettingTexts(raw, defaults) {
    if (!isSettingsRecord(raw)) return defaults;
    for (const [key, value] of Object.entries(defaults)) defaults[key] = readSettingValue(raw[key], value);
    return defaults;
  }

  /**
   * 转成可回填的标签文本，缺值或无法转换的对象留空交给成对校验。
   * @param {unknown} value 存档里的标签端点。
   * @returns {string} 输入框可编辑的文本。
   */
  function readStoryTagText(value) {
    try {
      return String(value ?? '');
    } catch {
      return '';
    }
  }

  /**
   * 预留已有标识后再补齐空缺，避免提前生成的 ID 或名称占用后续有效项。
   * @param {unknown} raw 存档中的预设数组。
   * @param {object[]} defaults 一项默认预设。
   * @returns {object[]} 可独立绑定场景的预设。
   */
  function normalizeApiPresets(raw, defaults) {
    if (!Array.isArray(raw) || !raw.length) return defaults;
    const [fallback] = defaults;
    const records = Array.from(raw, value => isSettingsRecord(value) ? value : {});
    const reservedIds = new Set();
    const usedIds = new Set();
    const reservedNames = new Set();
    for (const { id, name } of records) {
      if (typeof id === 'string' && id.trim()) reservedIds.add(id);
      if (typeof name === 'string' && name.trim()) reservedNames.add(name.trim());
    }
    let idNumber = 0;
    let nameNumber = 0;
    return records.map(({ id, name, protocol, tavernPresetName, baseUrl, apiKey, model,
      temperature, maxTokens, contextLength, timeoutSec }) => {
      // 递增编号配合集合查找，避免为每个缺项重新扫描整张列表。
      if (!reservedIds.has(id) || usedIds.has(id)) {
        do { id = `preset-${++idNumber}`; } while (reservedIds.has(id));
      }
      usedIds.add(id);
      if (typeof name !== 'string' || !name.trim()) {
        do { name = `API 预设 ${++nameNumber}`; } while (reservedNames.has(name));
      }
      return {
        id, name, protocol: API_PRESET_PROTOCOLS.has(protocol) ? protocol : fallback.protocol,
        tavernPresetName: readSettingValue(tavernPresetName, fallback.tavernPresetName),
        baseUrl: readSettingValue(baseUrl, fallback.baseUrl),
        apiKey: readSettingValue(apiKey, fallback.apiKey),
        model: readSettingValue(model, fallback.model),
        temperature: Number.isFinite(temperature) ? Math.min(2, Math.max(0, temperature)) : fallback.temperature,
        maxTokens: Number.isInteger(maxTokens) && maxTokens >= 1 ? maxTokens : fallback.maxTokens,
        // 上下文长度作为预设配置保存，使用可精确往返存档的正整数。
        contextLength: Number.isSafeInteger(contextLength) && contextLength > 0 ? contextLength : fallback.contextLength,
        timeoutSec: Number.isInteger(timeoutSec) && timeoutSec >= 1 && timeoutSec <= 600 ? timeoutSec : fallback.timeoutSec,
      };
    });
  }

  /**
   * 在存档入口按现行结构补齐设置，后续表单、清理与保存可直接使用确定的字段。
   * @param {unknown} raw 酒馆提供的设置快照。
   * @returns {object} 规范化设置，重复读入不会再改变其内容。
   */
  function normalizeSettings(raw) {
    const defaults = createDefaultSettings();
    if (!isSettingsRecord(raw)) return defaults;
    const apiPresets = normalizeApiPresets(raw.apiPresets, defaults.apiPresets);
    const presetIds = new Set(apiPresets.map(({ id }) => id));
    const bindings = isSettingsRecord(raw.sceneBindings) ? raw.sceneBindings : {};
    const { selectPresetId, visionPresetId } = bindings;
    const send = isSettingsRecord(raw.send) ? raw.send : {};
    const privacy = isSettingsRecord(raw.privacy) ? raw.privacy : {};
    const storyTags = Array.isArray(raw.storyTags) ? [] : defaults.storyTags;
    if (Array.isArray(raw.storyTags)) {
      for (const row of raw.storyTags) {
        if (isSettingsRecord(row)) storyTags.push({ start: readStoryTagText(row.start), end: readStoryTagText(row.end) });
      }
    }
    return {
      apiPresets,
      sceneBindings: {
        selectPresetId: presetIds.has(selectPresetId) ? selectPresetId : apiPresets[0].id,
        visionPresetId: presetIds.has(visionPresetId) ? visionPresetId : apiPresets[0].id,
      },
      send: {
        position: readSettingChoice(send.position, SEND_POSITIONS, defaults.send.position),
        contentType: readSettingChoice(send.contentType, SEND_CONTENT_TYPES, defaults.send.contentType),
        jailbreakPrompt: readSettingValue(send.jailbreakPrompt, defaults.send.jailbreakPrompt),
        extraApiMode: readSettingChoice(send.extraApiMode, SEND_EXTRA_API_MODES, defaults.send.extraApiMode),
        historyDepth: Number.isInteger(send.historyDepth) && send.historyDepth >= 0 ? send.historyDepth : defaults.send.historyDepth,
        selectionPrompt: readSettingValue(send.selectionPrompt, defaults.send.selectionPrompt),
      },
      storyTags,
      roleTemplates: readSettingTexts(raw.roleTemplates, defaults.roleTemplates),
      presetPrompts: readSettingTexts(raw.presetPrompts, defaults.presetPrompts),
      privacy: {
        fabVisible: readSettingValue(privacy.fabVisible, defaults.privacy.fabVisible),
        fabSize: Number.isFinite(privacy.fabSize)
          ? Math.min(FAB_SIZE_MAX, Math.max(FAB_SIZE_MIN, Math.round(privacy.fabSize))) : defaults.privacy.fabSize,
        fabImage: readSettingValue(privacy.fabImage, defaults.privacy.fabImage),
        blurR18: readSettingValue(privacy.blurR18, defaults.privacy.blurR18),
        showTags: readSettingValue(privacy.showTags, defaults.privacy.showTags),
      },
      extraTopLevel: isSettingsRecord(raw.extraTopLevel) ? { ...raw.extraTopLevel } : defaults.extraTopLevel,
    };
  }

  const { extensionSettings, saveSettingsDebounced, getRequestHeaders } = P.SillyTavern.getContext();
  const savedState = extensionSettings[STORAGE_KEY] ?? {};
  let settings = normalizeSettings(savedState.settings);
  const PREVIOUS_OWNERS = new Map([['user', 'User'], ['char', 'Char'], ['USER 玩家', 'User'], ['Char 角色', 'Char'], ['双人通用', 'both']]);
  const PREVIOUS_RATINGS = new Map([['R-15', 'R15'], ['R-18', 'R18']]);
  const PREVIOUS_WEAR_SLOTS = new Map(PART_CATEGORIES.map(({ id, name }) => [name, id]));
  // 读入时合并连身的两种写法，让表单、侧栏计数和筛选使用同一个部位键。
  PREVIOUS_WEAR_SLOTS.set('outfit', 'dress');
  let wearSlots = readWearSlots(savedState.wearSlots ?? []);
  let defaultWardrobeIsPlaceholder = !savedState.wardrobes?.length;

  /** 读取独立的启停状态，浏览器存储不可用时返回默认开启。 */
  function readPluginEnabled() {
    try {
      return P.localStorage.getItem(ENABLED_KEY) !== 'false';
    } catch {
      return true;
    }
  }

  /**
   * 为新增、导入和套装保存提供同一套默认字段，各单品独立持有数组和附加数据。
   * @param {string} id 单品 ID。
   * @param {string} wardrobeId 所属衣柜 ID。
   * @returns {object} 尚未写入库存的单品数据。
   */
  function createItem(id, wardrobeId) {
    return {
      id, wardrobeId, title: '', owner: 'Char', category: '', wearSlot: '', rating: null, lastUsedAt: null,
      tags: [], desc: '', frontImg: '', backImg: '', fav: false, wbEnabled: false,
      boundWorldbook: '', boundChars: [], workshop: createItemWorkshop(), equippedUser: false, equippedChar: false, extra: {},
    };
  }

  /**
   * 兼容旧导出中的毫秒时间戳，并为存档和新备份建立统一的 UTC 表示。
   * @param {unknown} value 文件或存档中的最近使用时间。
   * @returns {string|null|undefined} ISO 时间、未使用的 null，或格式有误的 undefined。
   */
  function readLastUsedAt(value) {
    if (value == null || value === '' || value === 0) return null;
    // 毫秒数必须是整数。转换前取回时间值，可同时识别无效字符串和超出日期范围的数值。
    const timestamp = typeof value === 'string' ? Date.parse(value) : Number.isSafeInteger(value) ? value : NaN;
    const date = new Date(timestamp);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
  }

  /**
   * 从存档或备份读入单品分类，统一部位键。旧归属只用来补齐从未保存过的候选状态。
   * @param {object} record 入口取得的单品，允许缺少字段。
   * @returns {object} 已转换的分类字段及可由入口报告的时间格式错误。
   */
  function readItemClassification(record) {
    const { owner: originalOwner = '', rating, wearSlot = '', extra } = record;
    const owner = PREVIOUS_OWNERS.get(originalOwner) ?? originalOwner;
    const previouslyDerived = PREVIOUS_OWNERS.has(originalOwner) || originalOwner === 'both';
    const usedAt = Object.hasOwn(record, 'lastUsedAt') ? record.lastUsedAt : extra?.lastUsedAt;
    return {
      owner, rating: PREVIOUS_RATINGS.get(rating) ?? (rating || null),
      wearSlot: PREVIOUS_WEAR_SLOTS.get(wearSlot) ?? wearSlot,
      // 旧导入器把当时未识别的候选字段放在 extra，显式值优先于旧版派生值。
      equippedUser: (record.equippedUser ?? extra?.equippedUser ?? record.poolUser
        ?? (previouslyDerived && (owner === 'User' || owner === 'both'))) === true,
      equippedChar: (record.equippedChar ?? extra?.equippedChar ?? record.poolChar
        ?? (previouslyDerived && (owner === 'Char' || owner === 'both'))) === true,
      lastUsedAt: readLastUsedAt(usedAt),
    };
  }

  /**
   * 将已存记录转换为当前库存字段，保留原图和未知附加数据。
   * @param {object} record 酒馆存档里的单品。
   * @returns {object} 只使用现行字段的内存记录。
   */
  function readStoredItem(record) {
    const { poolUser, poolChar, extra = {}, workshop, ...item } = record;
    const { equippedUser, equippedChar, lastUsedAt, ...otherExtra } = extra;
    const classification = readItemClassification({ ...item, poolUser, poolChar, extra: { equippedUser, equippedChar, lastUsedAt } });
    return {
      ...createItem(item.id, item.wardrobeId), ...item, ...classification,
      // 已存的坏时间只按未使用展示，其余单品数据仍可读。
      lastUsedAt: classification.lastUsedAt ?? null,
      workshop: { ...createItemWorkshop(), ...workshop }, extra: otherExtra,
    };
  }

  /**
   * 在存档或导入入口清理自定义部位，保留名称顺序与部位键的唯一性。
   * @param {unknown[]} slots 外部提供的自定义部位列表。
   * @returns {string[]} 可与十二个内置部位合并的名称。
   */
  function readWearSlots(slots) {
    const names = new Set();
    for (const value of slots) {
      if (typeof value !== 'string') continue;
      const name = value.trim();
      if (name && !PART_LABELS.has(name) && !PREVIOUS_WEAR_SLOTS.has(name) && !RESERVED_WEAR_SLOTS.has(name)) names.add(name);
    }
    return [...names];
  }

  /**
   * 创建一套单品视觉工坊的默认值，用于新建、回填和导入校验。
   * @returns {object} 七个现有工坊字段。
   */
  function createItemWorkshop() {
    return {
      style: VISION_STYLES.keys().next().value, instruction: '', includeImages: true,
      description: '', prompt: '', moss: '', novelTags: '',
    };
  }

  /** 判断附加数据是否为现有搭配台可读取的套装，未知同名字段仍原样保存。 */
  function getItemOutfit(item) {
    const outfit = item?.extra.outfit;
    return Array.isArray(outfit?.slots) && outfit.workshop && typeof outfit.workshop === 'object'
      && outfit.slots.every(slot => typeof slot?.id === 'string' && typeof slot.name === 'string') ? outfit : undefined;
  }

  /** 判断搭配台使用的图片地址是否为完整的 HTTP 或 HTTPS URL。 */
  function isImageUrl(value) {
    if (!HTTP_IMAGE_PREFIX.test(value)) return false;
    try {
      return Boolean(new P.URL(value).hostname);
    } catch {
      return false;
    }
  }

  const initialWardrobes = defaultWardrobeIsPlaceholder
    ? [{ id: DEFAULT_WARDROBE_ID, name: '默认主衣柜' }] : savedState.wardrobes;
  const WARDROBES = new Map(initialWardrobes.map(record => [record.id, record]));
  const WARDROBE_GROUPS = new Map((savedState.wardrobeGroups ?? []).map(record => [record.id, record]));

  /** 返回实际可用的衣柜 ID，删除衣柜时排除即将移除的 ID。 */
  function getDefaultWardrobeId(excludedId) {
    if (DEFAULT_WARDROBE_ID !== excludedId && WARDROBES.has(DEFAULT_WARDROBE_ID)) return DEFAULT_WARDROBE_ID;
    for (const id of WARDROBES.keys()) if (id !== excludedId) return id;
    return undefined;
  }

  const INSPECTOR_TABS = [
    ['inspPaneBasic', '1. 基础属性'],
    ['inspPaneAI', '2. AI 视觉工坊'],
    ['inspPaneWorld', '3. 世界书绑定'],
  ];
  const MATRIX_TABS = [
    ['matrixPaneBasic', '1. 基础属性'],
    ['matrixPaneAI', '2. AI 视觉工坊'],
  ];
  const SETTINGS_TABS = [
    ['paneApiPresets', 'API预设', 'sliders'],
    ['paneWardrobePresets', '衣柜预设', 'archive'],
    ['paneSendContent', '发送内容', 'send'],
    ['paneStoryTags', '正文标签', 'book'],
    ['paneRoleDescriptions', '角色描述', 'user'],
    ['panePresetDescriptions', '预设描述', 'pencil'],
    ['panePrivacyDisplay', '隐私显示', 'sliders'],
    ['paneDisplayStorage', '显示与存储', 'database'],
  ];
  // 两组内层页签独立切换，各自的首项用于弹窗重置。
  const ROLE_DESCRIPTION_TABS = [
    ['roleUserTemplates', 'User模板'],
    ['roleCharTemplates', 'Char模板'],
    ['roleImageTemplates', '图片模板'],
  ];
  const PRESET_DESCRIPTION_TABS = [
    ['presetClothingDescriptions', '衣服描述'],
    ['presetImageDescriptions', '生图描述'],
  ];

  // 默认配置定义原始顺序。槽位 ID 固定，编辑中的名称可修改和重复。
  const DEFAULT_SLOTS = [
    ['s1', '外套'], ['s2', '上装'], ['s3', '下装'], ['s4', '连身'],
    ['s5', '内衣'], ['s6', '袜品'], ['s7', '鞋履'], ['s8', '配饰'],
  ];
  const DEFAULT_SLOT_NAMES = new Map(DEFAULT_SLOTS);

  const CATEGORY_TABS = [
    { id: 'clothing', label: '服饰分类' },
    { id: 'parts', label: '部位分类' },
  ];

  // 存档只在读入时转换字段，首次展示和筛选不会触发写盘。
  const initialWardrobeScope = getDefaultWardrobeId();
  const initialItems = (savedState.items ?? []).map(readStoredItem);
  // 套装库使用整个衣柜范围，批量勾选只可访问画廊当前结果。
  const scopedItems = new Map();
  const visibleItems = new Map();
  let wardrobeScope = initialWardrobeScope;
  const SLOTS_BY_ID = new Map(DEFAULT_SLOTS.map(([id, name]) => [id, { id, name, itemId: null }]));
  const RATING_DOTS = new Map(RATINGS.map(rating => [rating.key, rating.dot]));
  // 两个画廊快捷按钮独立控制玩家与角色候选池。
  const USER_AFFILIATION = '归属user';
  const CHAR_AFFILIATION = '归属char';
  const GALLERY_SHORTCUTS = [
    ['all', '全部服饰', 'galleryAllCount', 'layers'],
    ['user', USER_AFFILIATION, 'galleryEquippedUserCount', 'send', 'sky'],
    ['char', CHAR_AFFILIATION, 'galleryEquippedCharCount', 'send', 'emerald'],
    ['recent', '最近使用', 'galleryRecentCount', 'clock'],
    ['unsorted', '待整理', 'galleryUnsortedCount', 'inbox'],
    ['favorite', '常用收藏', 'galleryFavoriteCount', 'star'],
  ];
  const OWNER_SHORTCUTS = [
    { owner: 'user', field: EQUIPPED_FIELDS.user, label: '归属 USER' },
    { owner: 'char', field: EQUIPPED_FIELDS.char, label: '归属 Char' },
  ];
  const CANDIDATE_LABELS = new Map([['user', 'USER 候选'], ['char', 'Char 候选'], ['both', '通用 候选']]);
  const GALLERY_SORT_KEYS = new Set(['default', 'equipped', 'recent', 'title']);
  const SEARCH_WHITESPACE = /\s+/u;
  const TAG_COLLATOR = new Intl.Collator('zh-u-co-pinyin');

  /** @param {string} value 搜索词或字段。 @returns {string} 用于比较的文字。 */
  const normalizeSearchText = value => value.normalize('NFKC').toLowerCase();

  /**
   * 拆解搜索表达式，保留每个词是否限定为标签。
   * @param {string} query 搜索框内容。
   * @returns {{text: string, tagOnly: boolean}[]} 可直接用于匹配的词。
   */
  const parseSearch = query => normalizeSearchText(query).split(SEARCH_WHITESPACE)
    .filter(word => word && word !== '#')
    .map(word => ({ text: word.startsWith('#') ? word.slice(1) : word, tagOnly: word.startsWith('#') }));

  /**
   * 判定标签页归属，旧双人服饰可在两页编辑，其余旧值归到 Char 页。
   * @param {string} itemOwner 已保存的服饰归属。
   * @param {'User'|'Char'} owner 当前画廊页。
   * @returns {boolean} 是否计入当前页。
   */
  const matchesGalleryOwner = (itemOwner, owner) => itemOwner === 'both' || (owner === 'User' ? itemOwner === 'User' : itemOwner !== 'User');

  /** @param {object} item 当前单品。 @returns {boolean} 是否已有使用时间。 */
  const hasLastUsed = item => Boolean(item.lastUsedAt);

  /** @param {object} item 当前单品。 @returns {boolean} 是否没有内置服饰分类。 */
  const isUnsorted = item => !BUILTIN_CATEGORY_NAMES.has(item.category);

  /** @param {object} item 当前单品。 @returns {boolean} 是否加入任一候选池。 */
  const isEquipped = item => item.equippedUser === true || item.equippedChar === true;

  const QUICK_FILTERS = {
    /** @param {object} item 当前单品。 @returns {boolean} 是否加入 USER 候选池。 */
    user: item => item.equippedUser === true,
    /** @param {object} item 当前单品。 @returns {boolean} 是否加入 Char 候选池。 */
    char: item => item.equippedChar === true,
    recent: hasLastUsed, unsorted: isUnsorted,
    /** @param {object} item 当前单品。 @returns {boolean} 是否已收藏。 */
    favorite: item => item.fav === true,
  };

  /**
   * 搜索结果按词取交集。每件候选的标题、描述、分类与标签最多规范化一次。
   * @param {object} item 通过其他筛选的单品。
   * @param {{text: string, tagOnly: boolean}[]} terms 已解析的词。
   * @returns {boolean} 是否匹配所有搜索词。
   */
  const matchesSearch = (item, terms) => {
    const tags = item.tags.map(normalizeSearchText);
    const fields = terms.some(({ tagOnly }) => !tagOnly)
      ? [item.title, item.desc, item.category].map(normalizeSearchText) : [];
    return terms.every(({ text, tagOnly }) => tags.some(tag => tag.includes(text))
      || (!tagOnly && fields.some(value => value.includes(text))));
  };

  /**
   * 取所有已启用条件的交集，并保持库存顺序。
   * @param {Iterable<object>} items 库存或预先选出的范围、归属子集。
   * @param {object} criteria 可选 wardrobeIds、owner、quick、category、wearSlot、rating、tags 和已解析 terms。rating 为 null 时只查未分级。
   * @returns {object[]} 符合条件的单品。
   */
  const filterItems = (items, criteria) => {
    const { wardrobeIds, owner, quick, category, wearSlot, rating, tags = [], terms = [] } = criteria;
    const quickFilter = QUICK_FILTERS[quick];
    const results = [];
    for (const item of items) {
      if (wardrobeIds && !wardrobeIds.has(item.wardrobeId)) continue;
      if (owner && !matchesGalleryOwner(item.owner, owner)) continue;
      if (quickFilter && !quickFilter(item)) continue;
      if (category && item.category !== category) continue;
      if (wearSlot && (RESERVED_WEAR_SLOTS.has(item.wearSlot) || item.wearSlot !== wearSlot)) continue;
      if (rating !== undefined && item.rating !== rating) continue;
      if (tags.length) {
        // 为这件服饰建立一次索引，避免多选时为每个标签重复扫描。
        const itemTags = new Set(item.tags);
        if (!tags.every(tag => itemTags.has(tag))) continue;
      }
      if (terms.length && !matchesSearch(item, terms)) continue;
      results.push(item);
    }
    return results;
  };

  /** @param {string} a 第一个键。 @param {string} b 第二个键。 @returns {number} 确定性字典序。 */
  const compareKeys = (a, b) => a < b ? -1 : a > b ? 1 : 0;

  /**
   * 对显式排序将空字段放在最后，保留默认输入顺序。
   * @param {Iterable<object>} items 已筛选的服饰。
   * @param {'default'|'equipped'|'recent'|'title'} sortKey 排序方式。
   * @returns {object[]} 排序后的副本。
   */
  const sortItems = (items, sortKey) => {
    const results = [...items];
    if (sortKey === 'default') return results;
    return results.sort((a, b) => {
      let order;
      if (sortKey === 'equipped') order = Number(isEquipped(b)) - Number(isEquipped(a));
      else if (sortKey === 'recent') {
        // 时间在数据入口已转换为 ISO UTC，字符串比较即可按时间倒序。
        order = compareKeys(b.lastUsedAt || '', a.lastUsedAt || '');
      } else {
        order = Number(!a.title) - Number(!b.title) || (a.title || '').localeCompare(b.title || '', 'zh');
      }
      return order || compareKeys(a.id, b.id);
    });
  };

  /**
   * 单次遍历区分全范围计数和当前标签页计数。
   * @param {Iterable<object>} items 原始库存或范围内的库存。
   * @param {{owner: 'User'|'Char', wardrobeIds?: Set<string>}} scope 当前归属页及可选衣柜范围。
   * @returns {object} 顶部计数、侧栏计数和用于派生标签及结果的当前页库存。
   */
  const computeCounts = (items, { owner, wardrobeIds }) => {
    const top = { total: 0, User: 0, Char: 0, user: 0, char: 0 };
    const quick = { all: 0, user: 0, char: 0, recent: 0, unsorted: 0, favorite: 0 };
    const categories = new Map();
    const parts = new Map();
    const ownerItems = [];
    for (const item of items) {
      if (wardrobeIds && !wardrobeIds.has(item.wardrobeId)) continue;
      top.total++;
      if (matchesGalleryOwner(item.owner, 'User')) top.User++;
      if (matchesGalleryOwner(item.owner, 'Char')) top.Char++;
      if (QUICK_FILTERS.user(item)) top.user++;
      if (QUICK_FILTERS.char(item)) top.char++;
      if (!matchesGalleryOwner(item.owner, owner)) continue;
      ownerItems.push(item);
      for (const [key, matches] of QUICK_FILTER_ENTRIES) if (matches(item)) quick[key]++;
      categories.set(item.category, (categories.get(item.category) ?? 0) + 1);
      if (item.wearSlot && !RESERVED_WEAR_SLOTS.has(item.wearSlot)) {
        parts.set(item.wearSlot, (parts.get(item.wearSlot) ?? 0) + 1);
      }
    }
    quick.all = ownerItems.length;
    return { top, quick, categories, parts, ownerItems };
  };
  const QUICK_FILTER_ENTRIES = Object.entries(QUICK_FILTERS);

  /**
   * 统计每个标签出现在哪些单品中，单品内重复标签只算一次。
   * @param {Iterable<object>} items 当前标签页的单品。
   * @returns {{tag: string, count: number}[]} 按件数降序再按拼音排列的芯片。
   */
  const deriveTagChips = items => {
    const counts = new Map();
    for (const item of items) {
      for (const tag of new Set(item.tags)) if (tag) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
    return Array.from(counts, ([tag, count]) => ({ tag, count })).sort((a, b) =>
      b.count - a.count || TAG_COLLATOR.compare(a.tag, b.tag) || compareKeys(a.tag, b.tag));
  };

  const ITEM_IMAGE_FIELDS = [['frontImg', '正面视图'], ['backImg', '背面视图']];
  const IMAGE_DATA = /^data:(image\/[a-z\d.+-]+);base64,([a-z\d+/]+={0,2})$/i;
  const USER_IMAGE_ROOT = '/user/images/';
  const UNSAFE_FOLDER_CHARS = /[\\/:*?"<>|#%\x00-\x1f\x7f-\x9f]/g;
  const RESERVED_FOLDER_NAME = /^(?:con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\..*)?$/i;
  const IMAGE_SIGNATURES = [
    ['png', [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]],
    ['jpg', [0xff, 0xd8, 0xff]],
    ['gif', [0x47, 0x49, 0x46, 0x38, 0x37, 0x61]],
    ['gif', [0x47, 0x49, 0x46, 0x38, 0x39, 0x61]],
  ];
  const BACKUP_IMAGE_MAX_EDGE = 1600;
  const BACKUP_IMAGE_WEBP_QUALITY = 0.82;

  /**
   * 读取已确认是静态的位图。PNG 和 WebP 可能有动画，须在读取首帧前检查轨道。
   * @param {Blob} blob 酒馆保存的图片字节。
   * @returns {Promise<ImageBitmap|VideoFrame|undefined>} 可绘制的帧，无法确认静态时不返回帧。
   */
  const readStaticBackupFrame = async blob => {
    const format = await detectImageFormat(blob);
    if (format === 'jpg') return P.createImageBitmap(blob);
    if (format === 'gif' || !P.ImageDecoder) return;

    const decoder = new P.ImageDecoder({ data: blob.stream(), type: 'image/' + format, preferAnimation: true });
    try {
      await decoder.tracks.ready;
      if (decoder.tracks.selectedTrack?.animated === false) return (await decoder.decode()).image;
    } finally {
      decoder.close();
    }
  };

  /**
   * 仅在导出副本中缩放静态图，只有获得更小的 WebP 时才替换原始字节。
   * @param {Blob} blob 本次下载读取的原图。
   * @returns {Promise<Blob>} 可写入备份的 WebP 或原图。
   */
  const compressBackupImage = async blob => {
    let frame;
    try {
      frame = await readStaticBackupFrame(blob);
      if (!frame) return blob;

      const width = frame.displayWidth ?? frame.width;
      const height = frame.displayHeight ?? frame.height;
      const scale = Math.min(1, BACKUP_IMAGE_MAX_EDGE / Math.max(width, height));
      const canvas = PD.createElement('canvas');
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      canvas.getContext('2d').drawImage(frame, 0, 0, canvas.width, canvas.height);
      // 某些浏览器会以 PNG 代替不支持的编码格式，因此同时检查输出格式和体积。
      const encoded = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', BACKUP_IMAGE_WEBP_QUALITY));
      return encoded?.type === 'image/webp' && encoded.size < blob.size ? encoded : blob;
    } catch (error) {
      console.warn('[甄心甄意·衣柜] 无法压缩备份图片，已保留原图', error);
      return blob;
    } finally {
      frame?.close();
    }
  };

  /**
   * 按段编码图片地址，保留目录分隔符。设置与删除请求继续使用原始路径。
   * @param {string} path 酒馆返回的原始图片路径。
   * @returns {string} 可用于预览与同源请求的地址。
   */
  const imageUrl = path => path.split('/').map(encodeURIComponent).join('/');

  /**
   * 从图片实际字节识别格式，文件选择器与外部服务器提供的媒体类型可能不准确。
   * @param {Blob} blob 待上传的原始图片。
   * @returns {Promise<string>} 酒馆接受的图片格式。
   */
  const detectImageFormat = async blob => {
    const bytes = new Uint8Array(await blob.slice(0, 12).arrayBuffer());
    for (const [format, signature] of IMAGE_SIGNATURES) {
      if (signature.every((byte, index) => bytes[index] === byte)) return format;
    }
    // WEBP 的两个标记之间是 RIFF 容器长度，长度字段随文件而变。
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
      && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'webp';
    throw Error('请选择有效的 PNG、JPG、WEBP 或 GIF 图片。');
  };

  /**
   * 解码备份图片且保留原始字节，格式错误由导入预览报告。
   * @param {string} dataUrl 备份内联的 Base64 图片。
   * @returns {Blob} 原始图片和媒体类型。
   */
  const decodeBackupImage = dataUrl => {
    const match = IMAGE_DATA.exec(dataUrl);
    if (!match) throw Error('图片不是有效的 Base64 data URL。');
    const bytes = Uint8Array.from(P.atob(match[2]), character => character.charCodeAt(0));
    return new P.Blob([bytes], { type: match[1] });
  };

  /**
   * 仅读取原始字节的 Data URL，供上传与备份复用。
   * @param {Blob} blob 要读取的原始文件。
   * @returns {Promise<string>} 带媒体类型前缀的 Base64 数据。
   */
  const readImageDataUrl = blob => new Promise((resolve, reject) => {
    const reader = new P.FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

  /**
   * 在同一个超时信号内获取外链响应和完整响应体，图片格式交给上传入口检查。
   * @param {string} url 已校验的 HTTP 或 HTTPS 地址。
   * @returns {Promise<Blob>} 外链返回的原始字节及响应媒体类型。
   */
  const readLinkedImage = async url => {
    const signal = P.AbortSignal.any([listeners.signal, P.AbortSignal.timeout(12000)]);
    try {
      const response = await P.fetch(url, { signal, referrerPolicy: 'no-referrer' });
      if (!response.ok) throw Error('外链请求失败 (HTTP ' + response.status + ')');
      return await response.blob();
    } catch (error) {
      if (signal.reason?.name === 'TimeoutError') throw Error('外链请求超时（12 秒）', { cause: error });
      if (error.name === 'TypeError') throw Error('外链网络错误或 CORS 拦截', { cause: error });
      throw error;
    }
  };

  /**
   * 将图片原始字节保存到酒馆目录，返回服务端分配的路径。
   * @param {string|undefined} folderName 所属衣柜或设置目录的名称。
   * @param {string} prefix 文件名的用途前缀。
   * @param {Blob} blob 原始图片字节。
   * @returns {Promise<string>} 可存入衣柜设置的未编码绝对路径。
   */
  const storeImageToServer = async (folderName, prefix, blob) => {
    const format = await detectImageFormat(blob);
    const folder = (folderName ?? '').replace(UNSAFE_FOLDER_CHARS, '_').replace(/^[\s.]+|[\s.]+$/g, '');
    const ch_name = folder && !RESERVED_FOLDER_NAME.test(folder) ? folder : '默认主衣柜';
    const dataUrl = await readImageDataUrl(blob);
    listeners.signal.throwIfAborted();
    // 上传发出后保留响应读取，脚本卸载时仍可取得路径回收未提交的图片。
    const response = await P.fetch('/api/images/upload', {
      method: 'POST', headers: getRequestHeaders(),
      body: JSON.stringify({ image: dataUrl.slice(dataUrl.indexOf(',') + 1), format, ch_name, filename: prefix + '-' + createId('img-') }),
    });
    const body = await response.text();
    if (!response.ok) {
      const message = response.status === 413 ? '图片过大被服务器拒绝' : '图片上传失败';
      throw Error(message + ' (HTTP ' + response.status + ')：' + body);
    }
    let path;
    try {
      const result = JSON.parse(body);
      if (typeof result?.path === 'string') path = '/' + result.path.replace(/^\/+/, '');
    } catch {
      // 非 JSON 响应同样附上原文，便于排查酒馆或反代返回的页面。
    }
    if (!path?.startsWith(USER_IMAGE_ROOT) || path.length === USER_IMAGE_ROOT.length) {
      throw Error('图片上传返回无效路径 (HTTP ' + response.status + ')：' + body);
    }
    return path;
  };

  /**
   * 扫描当前库存一次，保护仍被其他记录或悬浮球引用的图片。
   * @returns {Set<string>} 正在使用的图片路径。
   */
  const referencedImagePaths = () => {
    const paths = new Set([settings.privacy.fabImage]);
    for (const item of ITEMS_BY_ID.values()) {
      if (item.frontImg) paths.add(item.frontImg);
      if (item.backImg) paths.add(item.backImg);
    }
    return paths;
  };

  /**
   * 尝试删除酒馆图片目录中已无引用的文件，删除失败不影响已提交的数据。
   * @param {string} path 待清理的原始图片路径。
   * @param {Set<string>} [references] 同一批删除请求共用的当前引用集合。
   * @param {AbortSignal} [signal] 页面首次清理任务共用的卸载和超时信号。
   * @returns {Promise<boolean>} 清理成功或无需删除时为 true。
   */
  const deleteServerImage = async (path, references, signal) => {
    if (!path?.startsWith(USER_IMAGE_ROOT) || (references ?? referencedImagePaths()).has(path)) return true;
    try {
      const response = await P.fetch('/api/images/delete', {
        method: 'POST', headers: getRequestHeaders(), body: JSON.stringify({ path: path.slice(1) }),
        signal: signal ?? P.AbortSignal.timeout(12000),
      });
      if (!response.ok) throw Error('HTTP ' + response.status + '：' + await response.text());
      return true;
    } catch (error) {
      if (!listeners.signal.aborted) console.warn('[甄心甄意·衣柜] 图片清理失败', path, error);
      return false;
    }
  };

  /**
   * 去重并共用本批请求的引用检查，避免批量删除时反复遍历库存。
   * @param {string[]} paths 本次提交替换或回滚的路径。
   * @returns {Promise<boolean>} 本批图片是否均已清理或仍有引用。
   */
  const deleteServerImages = async paths => {
    if (!paths.length) return true;
    const references = referencedImagePaths();
    const results = await Promise.all(Array.from(new Set(paths), path => deleteServerImage(path, references)));
    return results.every(Boolean);
  };

  /**
   * 将服务端图片转为可移植的 Data URL，重复检查默认读取原始字节。
   * @param {string} ref 设置中保存的原始路径。
   * @param {boolean} [compress] 本次导出是否尝试压缩图片。
   * @returns {Promise<string>} 可写入备份的图片数据。
   */
  const readBackupImage = async (ref, compress = false) => {
    const response = await P.fetch(imageUrl(ref), { signal: listeners.signal });
    if (!response.ok) throw Error('读取备份图片失败 (HTTP ' + response.status + ')');
    const blob = await response.blob();
    return readImageDataUrl(compress ? await compressBackupImage(blob) : blob);
  };

  const WARDROBE_PROFILE_UNSUPPORTED = '当前酒馆版本不支持按预设名称发起独立请求，请改用 OpenAI 兼容协议';
  const WARDROBE_EMPTY_AI_REPLY = '接口返回了空内容';
  const WARDROBE_NETWORK_ERROR = '可能是网络不通，或接口未开放跨域（CORS）访问';

  /**
   * 从用户填写的服务根地址或完整 Chat Completions 端点读取请求基址。
   * @param {string} address 预设中的 Base URL。
   * @returns {URL} 可按路径拼接端点的浏览器地址。
   */
  function readWardrobeBaseUrl(address) {
    const value = address.trim();
    const url = /^https?:\/\//i.test(value) ? P.URL.parse(value) : null;
    if (!url?.hostname || url.username || url.password) throw Error('请输入有效的 HTTP 或 HTTPS 接口地址。');
    url.pathname = url.pathname.replace(/\/+$/, '').replace(/\/chat\/completions$/, '');
    url.hash = '';
    return url;
  }

  /**
   * 把路径追加到 Base URL 的版本路径后，保持地址自带的查询参数。
   * @param {URL} base 已规范化的根地址。
   * @param {string} path 以斜杠起始的接口路径。
   * @returns {URL} 本次请求专用的地址。
   */
  function wardrobeApiEndpoint(base, path) {
    const url = new P.URL(base);
    url.pathname = base.pathname.replace(/\/$/, '') + path;
    return url;
  }

  /**
   * 隐去请求凭据以及服务端可能回显的文本形式，错误截断必须在脱敏之后执行。
   * @param {string} message 待显示的反馈。
   * @param {string} apiKey 预设密钥。
   * @returns {string} 可显示在界面中的文本。
   */
  function redactWardrobeApiMessage(message, apiKey) {
    const forms = new Set();
    for (const value of [apiKey, apiKey.trim()]) {
      if (!value) continue;
      forms.add(value);
      forms.add(JSON.stringify(value).slice(1, -1));
      try {
        forms.add(encodeURIComponent(value));
      } catch {
        // 代理可能回显不成对的 UTF-16 字符，原始形式和 JSON 形式仍可移除。
      }
    }
    // 先移除完整形式，避免较短的凭据片段留下较长形式的一部分。
    for (const value of [...forms].sort((a, b) => b.length - a.length)) {
      message = message.replaceAll(value, '[已隐藏]');
    }
    return message;
  }

  /**
   * 为 OpenAI 兼容请求构造 JSON 请求头，填了密钥才发送认证头。
   * @param {string} apiKey 当前预设的接口密钥。
   * @returns {Headers} 可直接交给浏览器的请求头。
   */
  function wardrobeProviderHeaders(apiKey) {
    const headers = new P.Headers({ 'Content-Type': 'application/json' });
    const key = apiKey.trim();
    try {
      if (key) headers.set('Authorization', 'Bearer ' + key);
    } catch {
      // Headers.set 的错误可包含原始值，直接转成固定文案。
      throw Error('接口密钥格式无效，请检查是否包含换行或不受支持的字符。');
    }
    return headers;
  }

  /**
   * 让超时、界面取消和脚本卸载共享同一中断边界，向调用方区分中断与失败。
   * @param {number} seconds 请求允许的秒数。
   * @param {AbortSignal|undefined} callerSignal 调用方的取消信号。
   * @param {function(AbortSignal): Promise<*>} run 在该时限内执行的操作。
   * @returns {Promise<*>} 操作结果。
   */
  async function withWardrobeRequestSignal(seconds, callerSignal, run) {
    const timeout = P.AbortSignal.timeout(seconds * 1000);
    const signal = P.AbortSignal.any(callerSignal
      ? [callerSignal, listeners.signal, timeout] : [listeners.signal, timeout]);
    try {
      signal.throwIfAborted();
      const result = await run(signal);
      signal.throwIfAborted();
      return result;
    } catch (error) {
      if (signal.aborted) {
        if (signal.reason !== timeout.reason || !timeout.aborted) throw new P.DOMException('请求已取消', 'AbortError');
        throw Error('请求超时（' + seconds + ' 秒）');
      }
      throw error;
    }
  }

  /**
   * 停止等待没有中断接口的宿主 Promise，响应晚到时仍回收监听并消化拒绝。
   * @param {Promise<*>} work 宿主生成或文件读取。
   * @param {AbortSignal} signal 当前操作的中断信号。
   * @returns {Promise<*>} 可由调用方取消等待的结果。
   */
  function waitForWardrobeResult(work, signal) {
    return new Promise((resolve, reject) => {
      /** 在取消时结束等待，宿主生成仍由宿主自身管理。 @returns {void} */
      const abort = () => {
        signal.removeEventListener('abort', abort);
        reject(signal.reason);
      };
      signal.addEventListener('abort', abort, { once: true });
      if (signal.aborted) abort();
      Promise.resolve(work).then(resolve, reject).finally(() => signal.removeEventListener('abort', abort));
    });
  }

  /**
   * 读取直连的原始响应，网络异常只返回固定文案，避免暴露浏览器附带的请求信息。
   * @param {URL} url 请求地址。
   * @param {RequestInit} options 含超时与中断信号的参数。
   * @returns {Promise<{status: number, ok: boolean, body: string}>} 响应状态及正文。
   */
  async function fetchWardrobeAiResponse(url, options) {
    try {
      const response = await P.fetch(url.href, options);
      return { status: response.status, ok: response.ok, body: await response.text() };
    } catch {
      options.signal.throwIfAborted();
      throw Error(WARDROBE_NETWORK_ERROR);
    }
  }

  /**
   * 兼容成功 JSON 与非 JSON 错误体，输出前过滤凭据及嵌套的请求头。
   * @param {{status: number, ok: boolean, body: string}} response 接口原始响应。
   * @param {string} key 预设密钥。
   * @returns {*} JSON 响应，格式不符时由协议处理空内容。
   */
  function readWardrobeAiResponse(response, key) {
    let data;
    try {
      data = JSON.parse(response.body);
    } catch {
      // 少数代理会返回纯文本错误，显示时仍经过脱敏。
    }
    if (response.ok) return data;
    const message = data?.error?.message ?? data?.message ?? data?.error;
    const detail = typeof message === 'string' ? message
      : data && typeof data === 'object'
        ? JSON.stringify(data, (name, value) => /^(?:request[-_ ]?)?headers$/i.test(name) ? undefined : value)
        : response.body;
    const safe = redactWardrobeApiMessage(detail, key).trim().slice(0, 200);
    throw Error('接口返回 ' + response.status + (safe ? '：' + safe : ''));
  }

  /**
   * 将酒馆路径、外链与 data URL 转为同一种图片数据，不将 API 认证头带入图片请求。
   * @param {string[]} images 输入图片地址。
   * @param {AbortSignal} signal 图片读取与模型请求共用的信号。
   * @returns {Promise<{mime: string, base64: string}[]>} 保持原顺序的图片。
   */
  async function readWardrobeAiImages(images, signal) {
    const result = [];
    for (const source of images) {
      try {
        if (!source.startsWith(USER_IMAGE_ROOT) && !/^data:image\/|^https?:\/\//i.test(source)) throw Error();
        const url = source.startsWith(USER_IMAGE_ROOT) ? imageUrl(source) : source;
        const response = await P.fetch(url, { signal, referrerPolicy: 'no-referrer' });
        if (!response.ok) throw Error();
        const blob = await response.blob();
        if (!blob.type.startsWith('image/') || !blob.size) throw Error();
        const data = await waitForWardrobeResult(readImageDataUrl(blob), signal);
        result.push({ mime: blob.type.split(';', 1)[0], base64: data.slice(data.indexOf(',') + 1) });
      } catch {
        signal.throwIfAborted();
        throw Error('图片读取失败');
      }
    }
    return result;
  }

  /**
   * 生成 OpenAI 兼容消息，酒馆的 Chat Completion 配置也接受同样的图片块。
   * @param {{systemPrompt?: string, userPrompt: string}} payload 发送的文字。
   * @param {{mime: string, base64: string}[]} images 已读取的图片。
   * @returns {object[]} 独立于当前聊天记录的请求消息。
   */
  function wardrobeChatMessages({ systemPrompt, userPrompt }, images) {
    const messages = systemPrompt ? [{ role: 'system', content: systemPrompt }] : [];
    const content = images.length ? [
      { type: 'text', text: userPrompt },
      ...images.map(({ mime, base64 }) => ({ type: 'image_url', image_url: { url: 'data:' + mime + ';base64,' + base64 } })),
    ] : userPrompt;
    messages.push({ role: 'user', content });
    return messages;
  }

  /**
   * 发送 OpenAI 兼容生成请求，统一提取普通文本和分块文本。
   * @param {object} preset 已选定的预设。
   * @param {object} payload 带有效生成参数的请求。
   * @param {AbortSignal} signal 整次请求的中断信号。
   * @returns {Promise<string|undefined>} 模型响应中的文本。
   */
  async function requestWardrobeProvider(preset, payload, signal) {
    const { apiKey } = preset;
    const model = preset.model.trim();
    const url = wardrobeApiEndpoint(readWardrobeBaseUrl(preset.baseUrl), '/chat/completions');
    const headers = wardrobeProviderHeaders(apiKey);
    const images = await readWardrobeAiImages(payload.images, signal);
    const { maxTokens, temperature } = payload;
    const body = { model, messages: wardrobeChatMessages(payload, images), temperature };
    /** 复用相同的端点、消息和中断信号。 @param {object} data 请求体。 @returns {Promise<object>} 原始 HTTP 响应。 */
    const send = data => fetchWardrobeAiResponse(url, {
      method: 'POST', headers, body: JSON.stringify(data), signal,
    });

    let response = await send({ ...body, max_tokens: maxTokens });
    // 兼容只接受新 Token 参数的接口，同时将失败重试限制为一次。
    if (response.status === 400 && /\bmax_completion_tokens\b/i.test(response.body)) {
      response = await send({ ...body, max_completion_tokens: maxTokens });
    }
    const content = readWardrobeAiResponse(response, apiKey)?.choices?.[0]?.message?.content;
    return Array.isArray(content) ? content.map(block => typeof block?.text === 'string' ? block.text : '').join('') : content;
  }

  /**
   * 读取宿主连接配置列表，禁用扩展或尚未配置时由界面提供手动输入。
   * @param {object} [context] 当前酒馆上下文。
   * @returns {object[]} 可读取名称与 ID 的配置项。
   */
  function readWardrobeConnectionProfiles(context = P.SillyTavern.getContext()) {
    const saved = context.extensionSettings;
    const profiles = saved?.connectionManager?.profiles;
    if (saved?.disabledExtensions?.includes('connection-manager') || !Array.isArray(profiles)) return [];
    return profiles.filter(profile => typeof profile?.name === 'string' && profile.name && typeof profile.id === 'string');
  }

  /**
   * 确认可在独立请求里使用指定密钥。旧版服务会回退到当前活动密钥。
   * @param {AbortSignal} signal 当前请求的取消信号。
   * @returns {Promise<boolean>} 宿主是否具备配置级密钥支持。
   */
  async function wardrobeSupportsProfileSecret(signal) {
    try {
      const response = await P.fetch('/version', { signal });
      if (!response.ok) return false;
      const { pkgVersion } = await response.json();
      const match = /^(\d+)\.(\d+)\.\d+$/.exec(pkgVersion);
      return Boolean(match && (+match[1] > 1 || (+match[1] === 1 && +match[2] >= 18)));
    } catch {
      signal.throwIfAborted();
      return false;
    }
  }

  /**
   * 使用酒馆公开请求接口，保持宿主全局连接、预设和原有生成不受衣柜取消影响。
   * @param {object} preset 已选定的酒馆协议预设。
   * @param {object} payload 带有效生成参数的请求。
   * @param {AbortSignal} signal 整次请求的中断信号。
   * @returns {Promise<string|undefined>} 酒馆生成的文本。
   */
  async function requestWardrobeTavern(preset, payload, signal) {
    const context = P.SillyTavern.getContext();
    const { images, userPrompt, systemPrompt, maxTokens, temperature } = payload;
    if (preset.protocol === 'tavern') {
      if (images.length) throw Error('酒馆协议暂不支持附带图片');
      if (typeof context.generateRaw !== 'function') {
        throw Error('当前酒馆版本不支持脚本直接发起生成请求，请改用其他协议');
      }
      try {
        signal.throwIfAborted();
        return await waitForWardrobeResult(context.generateRaw({
          prompt: userPrompt, systemPrompt, responseLength: maxTokens,
        }), signal);
      } catch (error) {
        signal.throwIfAborted();
        if (error?.message === 'No message generated') throw Error(WARDROBE_EMPTY_AI_REPLY);
        throw Error('酒馆主 API 请求失败，请检查当前连接。');
      }
    }
    const service = context.ConnectionManagerRequestService;
    if (typeof service?.sendRequest !== 'function' || context.extensionSettings?.disabledExtensions?.includes('connection-manager')) {
      throw Error(WARDROBE_PROFILE_UNSUPPORTED);
    }
    const name = preset.tavernPresetName.trim();
    const profile = readWardrobeConnectionProfiles(context).find(entry => entry.name === name);
    if (!profile) {
      throw Error('未找到名为「' + redactWardrobeApiMessage(name, preset.apiKey) + '」的酒馆预设');
    }
    const type = context.CONNECT_API_MAP?.[profile.api]?.selected;
    if (images.length && type !== 'openai') throw Error('当前酒馆连接配置不支持附带图片');
    if (profile['secret-id'] && !await wardrobeSupportsProfileSecret(signal)) throw Error(WARDROBE_PROFILE_UNSUPPORTED);
    const messages = wardrobeChatMessages(payload, await readWardrobeAiImages(images, signal));
    try {
      signal.throwIfAborted();
      const reply = await waitForWardrobeResult(
        service.sendRequest(profile.id, messages, maxTokens, { signal, stream: false, extractData: true }, { temperature }), signal,
      );
      return reply?.content;
    } catch {
      signal.throwIfAborted();
      throw Error('酒馆连接配置请求失败，请检查该配置。');
    }
  }

  /**
   * 统一 AI 请求接口。场景调用使用已保存绑定，传入对象时直接测试该份预设。
   * @param {object|'select'|'vision'} target API 预设对象或场景。
   * @param {{userPrompt: string, systemPrompt?: string, images?: string[], maxTokens?: number, temperature?: number, signal?: AbortSignal}} payload 请求内容。
   * @returns {Promise<string>} 模型返回的非空文本。
   */
  async function requestWardrobeAI(target, payload) {
    let preset = target;
    if (typeof target === 'string') {
      const id = settings.sceneBindings[target === 'select' ? 'selectPresetId' : 'visionPresetId'];
      preset = settings.apiPresets.find(entry => entry.id === id);
      if (!preset) throw Error('未找到场景绑定的 API 预设，请先在设置中心配置');
    }
    const request = {
      ...payload,
      images: payload.images ?? [],
      maxTokens: payload.maxTokens ?? preset.maxTokens,
      temperature: payload.temperature ?? preset.temperature,
    };
    const reply = await withWardrobeRequestSignal(preset.timeoutSec, payload.signal, signal =>
      preset.protocol === 'openai'
        ? requestWardrobeProvider(preset, request, signal) : requestWardrobeTavern(preset, request, signal));
    if (typeof reply !== 'string' || !reply.trim()) throw Error(WARDROBE_EMPTY_AI_REPLY);
    return reply;
  }

  /**
   * 从 OpenAI 兼容端点拉取模型，去重时保留服务端原有顺序。
   * @param {object} preset 当前草稿预设。
   * @param {{signal?: AbortSignal}} [options] 请求的外部中断信号。
   * @returns {Promise<string[]>} 已去重的模型列表。
   */
  async function fetchWardrobeModels(preset, { signal: callerSignal } = {}) {
    if (preset.protocol !== 'openai') throw Error('酒馆协议使用酒馆当前配置的模型。');
    const url = wardrobeApiEndpoint(readWardrobeBaseUrl(preset.baseUrl), '/models');
    const headers = wardrobeProviderHeaders(preset.apiKey);
    const seconds = Number.isInteger(preset.timeoutSec) && preset.timeoutSec >= 1 && preset.timeoutSec <= 600
      ? preset.timeoutSec : createDefaultApiPreset().timeoutSec;
    return withWardrobeRequestSignal(seconds, callerSignal, async signal => {
      const response = await fetchWardrobeAiResponse(url, { method: 'GET', headers, signal });
      const list = readWardrobeAiResponse(response, preset.apiKey)?.data;
      if (!Array.isArray(list)) return [];
      // 单次扫描收集非空模型 ID，Set 同时提供去重和初次出现的顺序。
      const models = new Set();
      for (const entry of list) {
        if (typeof entry?.id === 'string' && entry.id) models.add(entry.id);
      }
      return [...models];
    });
  }

  const BACKUP_FORMAT = 'wardrobe-items';
  const BACKUP_VERSION = 2;
  const BACKUP_ZIP_ENTRY = 'wardrobe-items.json';
  const BACKUP_KEYS = new Set(['format', 'version', 'wardrobes', 'items', 'wearSlots', 'wardrobeGroups']);
  const ITEM_KEYS = new Set(Object.keys(createItem('', '')));
  const PREVIOUS_POOL_FIELDS = ['poolUser', 'poolChar'];
  const VALID_RATINGS = new Set(RATINGS.map(({ key }) => key));
  const VALID_WEAR_SLOTS = new Set([...PART_LABELS.keys(), ...RESERVED_WEAR_SLOTS]);

  /** 判断导入边界收到的值是否为 JSON 对象。 */
  const isBackupObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);

  /** 比较备份元数据，由字段和值决定是否相同，避免对象键顺序触发冲突。 */
  const equalBackupValue = (left, right) => {
    if (left === right) return true;
    if (Array.isArray(left)) {
      return Array.isArray(right) && left.length === right.length
        && left.every((value, index) => equalBackupValue(value, right[index]));
    }
    if (!isBackupObject(left) || !isBackupObject(right)) return false;
    const keys = Object.keys(left);
    return keys.length === Object.keys(right).length
      && keys.every(key => Object.hasOwn(right, key) && equalBackupValue(left[key], right[key]));
  };

  /** 检查衣柜或组合的身份字段，把缺名或重复 ID 留给导入报告。 */
  const readBackupRecords = (records, kind, issues) => {
    const seen = new Set();
    const valid = [];
    for (const [index, record] of records.entries()) {
      if (!isBackupObject(record) || typeof record.id !== 'string' || !record.id.trim()
        || typeof record.name !== 'string' || !record.name.trim() || seen.has(record.id)) {
        issues.push(`${kind}第 ${index + 1} 条缺少有效 ID、名称，或 ID 重复。`);
        continue;
      }
      seen.add(record.id);
      valid.push(record);
    }
    return valid;
  };

  /**
   * 校验一个单品，并把可移植的图片与将要存入设置的字段分开。
   * @param {object} source 外部备份记录。
   * @param {number} version 已校验的备份版本。
   * @param {object} report 导入报告，用于记录转换和未知枚举。
   * @param {Set<string>} knownWearSlots 备份可使用的内置及自定义部位键。
   * @returns {object} 库存记录与待上传图片。
   */
  const readBackupItem = (source, version, report, knownWearSlots) => {
    if (!isBackupObject(source) || typeof source.id !== 'string' || !source.id.trim()) throw Error('缺少有效的单品 ID。');
    const item = createItem(source.id, '');
    const extras = Object.entries(source).filter(([key]) => !ITEM_KEYS.has(key) && !PREVIOUS_POOL_FIELDS.includes(key)
      && (version !== 1 || (key !== 'frontUrl' && key !== 'backUrl')));
    if (Object.hasOwn(source, 'extra')) {
      if (!isBackupObject(source.extra)) throw Error('extra 必须是对象。');
      const flatKeys = new Set(extras.map(([key]) => key));
      for (const [key, value] of Object.entries(source.extra)) {
        // 在时间转成正式字段之前，旧备份也可能把它存入附加字段。
        if (key === 'lastUsedAt' && !Object.hasOwn(source, key)) continue;
        if (ITEM_KEYS.has(key) || flatKeys.has(key)) throw Error(`extra 中的 ${key} 与已有字段冲突。`);
        extras.push([key, value]);
      }
    }
    for (const key of PREVIOUS_POOL_FIELDS) {
      if (Object.hasOwn(source, key) && typeof source[key] !== 'boolean') throw Error(`${key} 的类型不符合格式。`);
    }
    for (const key of ITEM_KEYS) {
      if (key === 'extra' || key === 'frontImg' || key === 'backImg' || key === 'lastUsedAt' || !Object.hasOwn(source, key)) continue;
      const value = source[key];
      const expected = item[key];
      if (expected === null) {
        if (value !== null && typeof value !== 'string') throw Error(`${key} 必须是字符串或 null。`);
        item[key] = value;
        continue;
      }
      if (key === 'workshop') {
        if (!isBackupObject(value) || Object.entries(expected).some(([name, field]) =>
          Object.hasOwn(value, name) && typeof value[name] !== typeof field)) {
          throw Error('workshop 的字段类型不符合格式。');
        }
        item.workshop = { ...expected, ...value };
        continue;
      }
      if (Array.isArray(expected) ? !Array.isArray(value) || !value.every(element => typeof element === 'string')
        : typeof expected !== typeof value) throw Error(`${key} 的类型不符合格式。`);
      item[key] = value;
    }
    const classification = readItemClassification(source);
    if (classification.lastUsedAt === undefined) throw Error('lastUsedAt 不是有效的时间。');
    const images = new Map();
    const notes = [];
    for (const [key, side] of ITEM_IMAGE_FIELDS) {
      const legacyKey = key === 'frontImg' ? 'frontUrl' : 'backUrl';
      const sourceKey = version === 1 && Object.hasOwn(source, legacyKey) ? legacyKey : key;
      const value = Object.hasOwn(source, sourceKey) ? source[sourceKey] : '';
      if (value === '') continue;
      // 旧版也允许填写外部链接，保留原链接和提示，避免当成空图静默丢掉。
      if (version === 1 && sourceKey === legacyKey && typeof value === 'string' && isImageUrl(value)) {
        if (extras.some(([name]) => name === legacyKey)) throw Error(`两个 ${legacyKey} 字段冲突。`);
        extras.push([legacyKey, value]);
        notes.push(`${item.id} ${side}是外部链接，已保留链接。`);
      } else {
        if (typeof value !== 'string') throw Error(`${side}格式错误。`);
        images.set(key, decodeBackupImage(value));
      }
    }
    item.extra = Object.fromEntries(extras);
    for (const key of ['owner', 'rating', 'wearSlot']) {
      if (source[key] && source[key] !== classification[key]) notes.push(`${item.id} ${key}：${source[key]} → ${classification[key]}`);
    }
    if (PREVIOUS_POOL_FIELDS.some(key => Object.hasOwn(source, key))) notes.push(`${item.id} 已转换独立候选池字段。`);
    Object.assign(item, classification);
    if (notes.length) report.migrations.push(...notes);
    for (const [key, values] of [['owner', ITEM_OWNER_LABELS], ['rating', VALID_RATINGS], ['wearSlot', knownWearSlots]]) {
      if (Object.hasOwn(source, key) && item[key] && !values.has(item[key])) {
        report.enums.push(`${item.id} ${key} = ${JSON.stringify(item[key])}`);
      }
    }
    return { item, images };
  };

  /**
   * 读取 v1 或 v2 的备份内容，把结构问题逐条记入导入报告。
   * @param {unknown} data JSON 解码结果。
   * @returns {object} 通过校验的记录、图片和元数据。
   */
  const parseWardrobeBackup = data => {
    if (!isBackupObject(data) || data.format !== BACKUP_FORMAT || (data.version !== 1 && data.version !== 2)
      || !Array.isArray(data.wardrobes) || !Array.isArray(data.items)
      || (Object.hasOwn(data, 'wearSlots') && !Array.isArray(data.wearSlots))
      || (Object.hasOwn(data, 'wardrobeGroups') && !Array.isArray(data.wardrobeGroups))) {
      throw Error('请选择有效的酒馆衣柜 v1 或 v2 JSON。');
    }
    const report = { issues: [], enums: [], migrations: [], invalidItems: 0 };
    const wardrobes = readBackupRecords(data.wardrobes, '衣柜', report.issues);
    const groups = readBackupRecords(data.wardrobeGroups ?? [], '组合', report.issues).filter(group => {
      if (Array.isArray(group.wardrobeIds) && group.wardrobeIds.every(id => typeof id === 'string')) return true;
      report.issues.push(`组合「${group.name}」的成员列表格式错误。`);
      return false;
    });
    const items = [];
    const ids = new Set();
    const importedWearSlots = Object.hasOwn(data, 'wearSlots') ? readWearSlots(data.wearSlots) : undefined;
    const knownWearSlots = new Set([...VALID_WEAR_SLOTS, ...wearSlots, ...(importedWearSlots ?? [])]);
    for (const [index, record] of data.items.entries()) {
      try {
        if (ids.has(record?.id)) throw Error('单品 ID 在备份中重复。');
        const entry = readBackupItem(record, data.version, report, knownWearSlots);
        ids.add(entry.item.id);
        items.push(entry);
      } catch (error) {
        report.invalidItems++;
        report.issues.push(`单品第 ${index + 1} 条：${error.message}`);
      }
    }
    const extraTopLevel = Object.fromEntries(Object.entries(data).filter(([key]) => !BACKUP_KEYS.has(key)));
    return { wardrobes, groups, items, wearSlots: importedWearSlots, extraTopLevel, report };
  };

  /**
   * 按 ID 优先匹配目标衣柜，名称匹配时保留本地衣柜，供查重和最终导入共用。
   * @param {object} backup 已解析的备份。
   * @param {object} current 当前衣柜、组合与服装索引。
   * @returns {object} 实际目标衣柜与来源 ID 映射。
   */
  const previewWardrobeImport = (backup, current) => {
    const replacePlaceholder = current.placeholder && backup.wardrobes.length > 0;
    const wards = replacePlaceholder ? new Map() : new Map(current.wardrobes);
    const names = new Map(Array.from(wards.values(), record => [record.name, record.id]));
    const destinations = new Map();
    const issues = [];
    for (const incoming of backup.wardrobes) {
      const { id, name } = incoming;
      const target = wards.get(id) ?? wards.get(names.get(name));
      if (!target && current.groups.has(id)) {
        issues.push(`衣柜「${incoming.name}」的 ID 已用于本地组合。`);
        continue;
      }
      if (!target) {
        wards.set(id, incoming);
        names.set(name, id);
      }
      destinations.set(id, target?.id ?? id);
    }
    return { replacePlaceholder, wards, destinations, issues };
  };

  /**
   * 为单品解析导入目标。缺少来源衣柜时沿用唯一目标的规则。
   * @param {object} item 备份中的服装。
   * @param {Map<string, string>} destinations 来源与实际衣柜的映射。
   * @returns {string|undefined} 实际目标衣柜 ID。
   */
  const importWardrobeId = (item, destinations) => item.wardrobeId ? destinations.get(item.wardrobeId)
    : destinations.size === 1 ? destinations.values().next().value : undefined;

  /**
   * 将名称和描述相同的目标衣柜服装聚在一起，只在这组候选内读取图片。
   * @param {object} item 待匹配服装。
   * @param {string} wardrobeId 实际存储或导入的衣柜 ID。
   * @returns {string} 文本匹配索引键。
   */
  const duplicateTextKey = (item, wardrobeId) => JSON.stringify([wardrobeId, item.title, item.desc ?? '']);

  /**
   * 以图片原始字节的 Base64 匹配正背面，存档里的路径和媒体类型可以不同。
   * @param {object} item 当前比较的服装。
   * @param {Map<string, Blob>} [images] 备份的内联图片，本地服装直接读取保存路径。
   * @returns {Promise<string>} 两侧图片的比较键，外链按地址比较。
   */
  const duplicateImageKey = async (item, images) => {
    const parts = [];
    for (const [field] of ITEM_IMAGE_FIELDS) {
      const blob = images?.get(field);
      const data = blob ? await readImageDataUrl(blob) : item[field] ? await readBackupImage(item[field]) : '';
      if (data) parts.push(data.slice(data.indexOf(',') + 1));
      else parts.push(['url', item.extra?.[field === 'frontImg' ? 'frontUrl' : 'backUrl'] || '']);
    }
    return JSON.stringify(parts);
  };

  /**
   * 同 ID 的服装优先匹配，其余服装在目标衣柜按名称、描述和正背面图片匹配。
   * @param {object} backup 已解析的备份。
   * @param {object} current 当前库存索引。
   * @param {Map<string, string>} destinations 实际导入目标。
   * @returns {Promise<Map<string, object>>} 备份服装 ID 到本地重复项的映射。
   */
  const findDuplicateGarments = async (backup, current, destinations) => {
    const incomingKeys = new Map();
    const candidates = new Map();
    for (const { item } of backup.items) {
      const wardrobeId = importWardrobeId(item, destinations);
      if (!wardrobeId || !item.title) continue;
      const key = duplicateTextKey(item, wardrobeId);
      incomingKeys.set(item.id, key);
      if (!candidates.has(key)) candidates.set(key, new Map());
    }
    const localImageKeys = new Map();
    for (const local of current.items.values()) {
      const group = candidates.get(duplicateTextKey(local, local.wardrobeId));
      if (!group) continue;
      try {
        const key = await duplicateImageKey(local);
        localImageKeys.set(local.id, key);
        if (!group.has(key)) group.set(key, local);
      } catch (error) {
        // 图片缺失无法确认内容重复；已有相同 ID 的服装仍须由用户选择。
        console.warn('[甄心甄意·衣柜] 无法读取待比对图片', error);
      }
    }
    const matches = new Map();
    for (const { item, images } of backup.items) {
      if (!importWardrobeId(item, destinations)) continue;
      const byId = current.items.get(item.id);
      const textKey = incomingKeys.get(item.id);
      const group = candidates.get(textKey);
      const imageKey = group?.size ? await duplicateImageKey(item, images) : undefined;
      const byContent = group?.get(imageKey);
      const local = byId ?? byContent;
      if (local) {
        matches.set(item.id, {
          local, title: item.title || local.title || '未命名服饰',
          sameContent: Boolean(byId
            ? imageKey && textKey === duplicateTextKey(byId, byId.wardrobeId) && imageKey === localImageKeys.get(byId.id)
            : byContent),
        });
      }
    }
    return matches;
  };

  /** 恢复组合及成员引用。成员无法全部恢复时保留本地定义并说明原因。 */
  const planImportedGroups = (imported, localGroups, wardrobes, destinations, report) => {
    const groups = new Map(localGroups);
    const names = new Map(Array.from(groups.values(), record => [record.name, record]));
    for (const group of imported) {
      const mapped = group.wardrobeIds.map(id => destinations.get(id));
      const members = [...new Set(mapped)];
      const local = groups.get(group.id) ?? names.get(group.name);
      if (members.includes(undefined) || members.length < 2 || wardrobes.has(group.id)) {
        report.issues.push(`组合「${group.name}」缺少可恢复的成员或 ID 冲突，已跳过。`);
      } else if (local) {
        if (!equalBackupValue(local.wardrobeIds, members)) report.issues.push(`组合「${group.name}」的成员与本地不同，保留本地定义。`);
      } else {
        const next = { ...group, wardrobeIds: members };
        groups.set(next.id, next);
        names.set(next.name, next);
        report.groups++;
      }
    }
    return groups;
  };

  /**
   * 生成待提交的快照和报告，先保留原库存供图片写入失败时继续使用。
   * @param {object} backup 已校验的备份记录。
   * @param {object} current 当前库存和设置索引。
   * @param {object} preview 已解析的目标衣柜。
   * @param {Map<string, object>} duplicates 需要处理的服装。
   * @param {'skip'|'overwrite'|'copy'} choice 本批重复服装的处理方式。
   * @returns {object} 待提交的库存、待写图片与导入报告。
   */
  const planWardrobeImport = (backup, current, preview, duplicates, choice = 'skip') => {
    const report = { ...backup.report, issues: [...backup.report.issues, ...preview.issues], unknownItems: new Set(),
      added: 0, updated: 0, skipped: backup.report.invalidItems, localOnly: 0, groups: 0 };
    const { wards, destinations } = preview;
    const groups = planImportedGroups(backup.groups, current.groups, wards, destinations, report);
    const items = new Map(current.items);
    const incomingIds = new Set();
    const targetIds = new Set(destinations.values());
    const incomingBackupIds = new Set(backup.items.map(({ item }) => item.id));
    const remappedIds = new Map();
    const accepted = new Map();
    for (const { item, images } of backup.items) {
      const wardrobeId = importWardrobeId(item, destinations);
      const local = duplicates.get(item.id)?.local;
      if (local) incomingIds.add(local.id);
      if (!wardrobeId || (local && choice === 'skip')) {
        if (local && item.id !== local.id) remappedIds.set(item.id, local.id);
        report.skipped++;
        const reason = wardrobeId ? '已跳过重复服装' : '目标衣柜未导入';
        report.issues.push(`单品「${item.title || item.id}」：${reason}。`);
        continue;
      }
      const replaced = choice === 'overwrite' ? local : undefined;
      let id = replaced?.id ?? item.id;
      if (local && choice === 'copy' && current.items.has(id)) {
        // 同 ID 的副本必须分配独立 ID，保留备份内其他单品原有的身份。
        do { id = createId('WD-'); } while (items.has(id) || incomingBackupIds.has(id));
      }
      if (id !== item.id) remappedIds.set(item.id, id);
      const next = { ...item, id, wardrobeId: replaced?.wardrobeId ?? wardrobeId, extra: { ...replaced?.extra, ...item.extra } };
      items.set(id, next);
      accepted.set(id, { item: next, images, outfit: getItemOutfit(item) });
      for (const key of Object.keys(item.extra)) report.unknownItems.add(key);
    }
    for (const [id, { item, outfit }] of accepted) {
      if (current.items.has(id)) report.updated++;
      else report.added++;
      // 导入套装里的衣服引用随副本或合并后的 ID 更新，保留本地套装的引用。
      if (remappedIds.size && outfit) {
        item.extra.outfit = { ...outfit, slots: outfit.slots.map(slot =>
          remappedIds.has(slot.itemId) ? { ...slot, itemId: remappedIds.get(slot.itemId) } : slot) };
      }
    }
    for (const item of current.items.values()) {
      if (targetIds.has(item.wardrobeId) && !incomingIds.has(item.id)) report.localOnly++;
    }
    const extraTopLevel = { ...current.settings.extraTopLevel };
    for (const [key, value] of Object.entries(backup.extraTopLevel)) {
      if (Object.hasOwn(extraTopLevel, key)) continue;
      Object.defineProperty(extraTopLevel, key, { value, enumerable: true, configurable: true, writable: true });
    }
    // 两份备份的自定义部位都可能被单品引用，追加新键并保持本地顺序。
    const nextWearSlots = [...new Set([...current.wearSlots, ...(backup.wearSlots ?? [])])];
    return { wards: wards.size ? wards : new Map(current.wardrobes), groups, items,
      accepted: [...accepted.values()], extraTopLevel, nextWearSlots, report };
  };

  /** @param {object} item 待导出的库存服饰。 @returns {object} 已知字段优先、待填入图片的可移植记录。 */
  const exportBackupItem = ({ extra, ...item }) => ({
    ...extra, ...item, frontImg: '', backImg: '',
  });

  /**
   * 按衣柜和两种分类取交集。同组用集合匹配，供实时件数和实际导出共用。
   * @param {Iterable<object>} items 当前库存。
   * @param {{wardrobeIds: Set<string>, categories: Set<string>, parts: Set<string>}} filters 已选条件。
   * @returns {object[]} 按库存顺序排列的匹配服饰。
   */
  const selectWardrobeExportItems = (items, { wardrobeIds, categories, parts }) => {
    const selected = [];
    for (const item of items) {
      if (!wardrobeIds.has(item.wardrobeId)) continue;
      // 「待整理」与画廊一致，涵盖没有正式服饰分类的记录。
      if (categories.size && !categories.has(BUILTIN_CATEGORY_NAMES.has(item.category) ? item.category : '')) continue;
      if (parts.size && !parts.has(item.wearSlot)) continue;
      selected.push(item);
    }
    return selected;
  };

  /**
   * 创建备份快照与待补图记录，组合和套装只引用包内数据。
   * @param {object} current 当前衣柜、组合、库存和设置索引。
   * @param {Set<string>} wardrobeIds 本次选择的衣柜。
   * @param {object[]} items 已筛选的服饰，与输出记录顺序相同。
   * @returns {object} 可补入内联图片的 v2 备份数据。
   */
  const planWardrobeExport = (current, wardrobeIds, items) => {
    const partial = wardrobeIds.size !== current.wardrobes.size || items.length !== current.items.size;
    const itemIds = partial ? new Set(items.map(({ id }) => id)) : undefined;
    return {
      ...current.settings.extraTopLevel, format: BACKUP_FORMAT, version: BACKUP_VERSION,
      wardrobes: [...current.wardrobes.values()].filter(({ id }) => wardrobeIds.has(id)),
      wearSlots: current.wearSlots,
      wardrobeGroups: [...current.groups.values()].filter(group => group.wardrobeIds.every(id => wardrobeIds.has(id))),
      items: items.map(item => {
        const record = exportBackupItem(item);
        const outfit = itemIds && getItemOutfit(item);
        if (outfit) {
          // 范围外服饰可能同 ID 存在于导入目标，显式清空可避免误关联，同时保留槽位布局。
          record.outfit = { ...outfit, slots: outfit.slots.map(slot =>
            slot.itemId && !itemIds.has(slot.itemId) ? { ...slot, itemId: null } : slot) };
        }
        return record;
      }),
    };
  };

  /**
   * 为浏览器生成 JSON 或含同一份 JSON 的 ZIP，复用当前备份结构。
   * @param {object} backup 已填好图片的备份数据。
   * @param {'json'|'zip'} format 用户选择的下载格式。
   * @returns {Promise<Blob>} 用于浏览器下载的文件体。
   */
  const createWardrobeBackupBlob = async (backup, format) => {
    const json = JSON.stringify(backup, null, 2) + '\n';
    if (format === 'json') return new P.Blob([json], { type: 'application/json' });
    return new WardrobeZip().file(BACKUP_ZIP_ENTRY, json).generateAsync({ type: 'blob', compression: 'DEFLATE' });
  };

  /**
   * 解开本功能生成的单文件数据包，校验完整性后把 JSON 交给共同的导入入口。
   * @param {File} file 用户选择的 ZIP 文件。
   * @returns {Promise<string>} 待解析的 JSON 文本。
   */
  const readWardrobeZip = async file => {
    try {
      const zip = await WardrobeZip.loadAsync(await file.arrayBuffer(), { checkCRC32: true });
      const entry = zip.file(BACKUP_ZIP_ENTRY);
      // JSZip 会规范化文件名，原始名称也须在根目录，以符合数据包约定。
      if (entry?.unsafeOriginalName !== BACKUP_ZIP_ENTRY || Object.keys(zip.files).length !== 1) {
        throw Error('压缩包结构不符合衣柜备份格式。');
      }
      return await entry.async('string');
    } catch (error) {
      throw Error('无法读取 ZIP，请选择有效的衣柜 ZIP 数据包。', { cause: error });
    }
  };

  // 图标与模板
  const HANGER_PATH = 'M12 3a3 3 0 0 0-3 3c0 1.3.8 2.4 2 2.8V11L4 16.2A2 2 0 0 0 5.2 20h13.6a2 2 0 0 0 1.2-3.8L13 11V8.8c1.2-.4 2-1.5 2-2.8a3 3 0 0 0-3-3z';
  const ICON = {
    hanger: `<path d="${HANGER_PATH}"/>`,
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<path d="M12 6v7m0 4h.01"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    pencil: '<path d="m15 5 4 4M4 20l4-1L20 7l-4-4L4 15z"/>',
    ai: '<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.6-3.2 1.5 1.5 0 0 1 1.2-2.4H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><path d="M7.5 11h.01M10 7.5h.01M14 7.5h.01M17 10h.01"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',
    power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/>',
    checkSquare: '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    archive: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>',
  };

  /** 按图标名、尺寸和描边宽度返回 SVG 标记。 */
  const icon = (n, s = 14, sw = 1.7) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ''}</svg>`;

  /** 按种子和视图标签生成确定颜色的 SVG 图片地址。 */
  const placeholder = (seed = '1', label = '正面视图') => {
    // 生成缩略图时直接遍历字符，保留原来的码点遍历和取色算法。
    let h = 12;
    for (const c of String(seed + label)) h = (h * 31 + c.charCodeAt(0)) % 360;
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'>` +
      `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${h} 12% 16%)'/><stop offset='1' stop-color='hsl(${(h + 35) % 360} 12% 8%)'/></linearGradient></defs>` +
      `<rect width='300' height='400' fill='url(#g)'/>` +
      `<g transform='translate(102 140) scale(4)' fill='none' stroke='rgba(255,255,255,.2)' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'><path d='${HANGER_PATH}'/></g>` +
      `<text x='150' y='265' text-anchor='middle' fill='rgba(255,255,255,.28)' font-family='sans-serif' font-size='13' letter-spacing='2'>${label}</text></svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  };

  /** 按标识、标题、正文、底栏和尺寸类生成弹窗，附带可定位到表单控件的提示气泡。 */
  const modalTpl = (id, title, body, foot = '', cls = '') => `
    <dialog class="backdrop" id="${id}" aria-labelledby="${id}-title">
      <div class="modal ${cls}">
        <div class="modal-h"><b id="${id}-title" style="font-size:13.5px">${title}</b><button class="icon-btn" data-ui="close-modals" aria-label="关闭弹窗">${icon('x', 16)}</button></div>
        <div class="modal-b">${body}</div>
        <div class="modal-toast-slot">
          <div class="modal-toast">
            <span class="toast-icon toast-error">${icon('alert', 16, 2.4)}</span>
            <span class="toast-icon toast-success">${icon('check', 18)}</span>
            <div class="toast-copy"><span id="${id}-error" role="alert" aria-atomic="true"></span><span role="status" aria-atomic="true"></span></div>
            <button class="icon-btn sm toast-dismiss" type="button" data-ui="dismiss-toast" aria-label="关闭提示">${icon('x', 14)}</button>
          </div>
        </div>
        ${foot ? `<div class="modal-f">${foot}</div>` : ''}
      </div>
    </dialog>`;

  /**
   * 为正背面提供预览、选图和移除入口。链接框失焦时显示服饰名称，聚焦时编辑真实路径。
   * @returns {string} 正背面详情媒体区标记。
   */
  const dualMediaTpl = () => `
    <div class="hero-media">
      ${[['正面', 'inspImgFront'], ['背面', 'inspImgBack']].map(([side, imageId]) => `
        <div class="media-slot" data-image-side="${imageId}">
          <div class="slot-head"><b>${side}视图</b><button type="button" class="link" data-ui="open-lightbox" data-image-id="${imageId}" aria-label="放大预览${side}视图">放大预览</button></div>
          <div class="slot-image">
            <button type="button" class="slot-thumb" data-ui="open-lightbox" data-image-id="${imageId}" aria-label="放大预览${side}缩略图" aria-describedby="inspImageDropHint">
              <img id="${imageId}" data-view="${side}视图" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="${side}图">
            </button>
            <button type="button" class="btn sm slot-upload" data-ui="choose-inspector-image" data-image-id="${imageId}" aria-label="上传图片（${side}视图）">${icon('upload', 13)}<span>上传图片</span></button>
            <input type="file" id="${imageId}File" data-inspector-image="${imageId}" accept="image/png,image/jpeg,image/webp" hidden>
          </div>
          <div class="slot-actions">
            <div class="slot-link-field">
              <input class="inp mono slot-url" data-image-link="${imageId}" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="${side}图片链接" placeholder="${side}图链接...">
              <span class="mono slot-link-name" aria-hidden="true" hidden><span></span><span></span></span>
            </div>
            <button type="button" class="link" data-ui="remove-inspector-image" data-image-id="${imageId}" aria-label="移除${side}图片" disabled>移除图片</button>
          </div>
        </div>`).join('')}
      <p class="inspector-drop-hint" id="inspImageDropHint" data-image-side="inspImgFront">拖入图片，或点击视图后按 Ctrl+V 粘贴。</p>
    </div>`;

  /**
   * 沿用详情页的图片卡片样式，为新建表单提供对应一面的图片操作。
   * @param {string} id 该侧链接框的 ID，也是卡片控件的前缀。
   * @param {string} view 正面或背面视图名称。
   * @returns {string} 单侧预览卡片标记。
   */
  const addOutfitMediaTpl = (id, view) => `
    <section class="media-slot" id="${id}Preview" aria-labelledby="${id}View">
      <div class="slot-head">
        <b id="${id}View">${view}</b>
        <button class="link" id="${id}Zoom" type="button" aria-label="放大预览${view}" disabled>放大预览</button>
      </div>
      <div class="slot-image">
        <div class="slot-thumb add-outfit-preview-frame" tabindex="0" role="group" aria-labelledby="${id}View" aria-describedby="addImageDropHint">
          <img data-view="${view}" alt="服饰${view}" decoding="async" referrerpolicy="no-referrer" hidden>
          <span class="add-outfit-preview-status" role="status">暂无图片</span>
        </div>
        <button type="button" class="btn sm slot-upload" id="${id}Choose" aria-label="选择${view}图片">${icon('upload', 13)}<span>选择图片</span></button>
        <input type="file" id="${id}File" accept="image/*" hidden>
      </div>
      <div class="slot-actions">
        <input class="inp mono slot-url" id="${id}" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="${view}图片链接" placeholder="图片链接">
        <button class="link" id="${id}Remove" type="button" aria-label="移除${view}图片" disabled>移除图片</button>
      </div>
    </section>`;

  /** @param {string} idAttr 分级控件的可选容器 ID。 @returns {string} 按固定顺序展示、默认选中 SFW 的分级控件。 */
  const ratingPickerTpl = (idAttr = '') => `
    <div class="rating-picker" ${idAttr ? `id="${idAttr}"` : ''}>
      ${RATINGS.map(({ key, dot, label }) => {
        const active = key === DEFAULT_FORM_RATING;
        return `<button type="button" class="rp-btn${active ? ' on' : ''}" data-ui="rp" data-rating="${ratingOption(key)}" aria-pressed="${active}"><i style="background:${dot}"></i>${label}</button>`;
      }).join('')}
    </div>`;

  /**
   * 生成表单控件及其标签，按需加入字段提示。
   * @param {string} label 字段标签。
   * @param {string} control 可信控件标记。
   * @param {string} [hint] 可信提示标记。
   * @param {string} [id] 标签关联的控件 ID。
   * @returns {string} 带标签的表单控件组。
   */
  const fieldTpl = (label, control, hint, id) => {
    const heading = `<label class="lbl"${id ? ` for="${id}"` : ''}>${label}</label>`;
    return `<div class="form-group">${hint ? `<div class="row">${heading}<span class="dim" style="font-size:11px">${hint}</span></div>` : heading}${control}</div>`;
  };

  /**
   * 让新建与详情使用同一组穿戴部位，空值代表未指定。
   * @param {string} id 控件 ID，用于关联标签和读取草稿值。
   * @param {string} label 字段的可见标签。
   * @returns {string} 带标签的原生部位选择框。
   */
  const wearSlotFieldTpl = (id, label) => fieldTpl(label,
    `<select class="inp" id="${id}" name="wearSlot">${wearSlotOptionsTpl()}</select>`, '', id);

  /** @returns {object[]} 内置和自定义部位，供画廊与单品控件按同一顺序展示。 */
  const currentPartCategories = () => PART_CATEGORIES.concat(wearSlots.map(name => ({ id: name, name, dot: CATEGORIES[0].dot })));

  /** @returns {string} 单品部位选项，使用部位键作为表单值。 */
  const wearSlotOptionsTpl = () => '<option value="">未指定</option>' + currentPartCategories().map(({ id, name }) =>
    `<option value="${escapeHTML(id)}">${escapeHTML(name)}</option>`).join('');

  /**
   * 让单件和批量编辑可选择同一组服饰分类。
   * @param {string} [selected] 单件表单的初始分类；批量表单由占位项起始。
   * @returns {string} 供原生选择框使用的分类选项。
   */
  const clothingCategoryOptionsTpl = selected => '<option>待整理</option>'
    + CATEGORIES.map(({ name }) => `<option${name === selected ? ' selected' : ''}>${name}</option>`).join('');

  /**
   * 生成归属与分类表单，新单品默认归属角色，旧归属由详情临时回填。
   * @param {string} [ownerId] 归属控件 ID，用于关联字段标签。
   * @param {string} [catId] 分类控件 ID，用于关联字段标签。
   * @returns {string} 归属与分类控件的 HTML 标记。
   */
  const ownerCatSelectTpl = (ownerId = '', catId = '') => `
    <div class="two-col">
      ${fieldTpl('归属对象', `<select class="inp" ${ownerId ? `id="${ownerId}"` : ''}><option value="User">${ITEM_OWNER_LABELS.get('User')}</option><option value="Char" selected>${ITEM_OWNER_LABELS.get('Char')}</option></select>`, '', ownerId)}
      ${fieldTpl('所属分类', `<select class="inp" ${catId ? `id="${catId}"` : ''}>${clothingCategoryOptionsTpl('正装礼服')}</select>`, '', catId)}
    </div>`;

  /** 接收可信模板中的标题、说明和右侧控件，返回一行设置标记。 */
  const cfgRowTpl = (title, sub, right) => `
    <div class="cfg-row"><div><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${right}</div>`;

  /**
   * 生成设置开关的原型标记，实际选中状态由设置回填。
   * @param {string} action 点击事件名称。
   * @param {string} id 控件 ID，用于回填和错误定位。
   * @param {string} label 供辅助技术读取的名称。
   * @returns {string} 开关按钮标记。
   */
  const switchTpl = (action, id, label) =>
    `<button type="button" class="sw on" id="${id}" data-ui="${action}" role="switch" aria-checked="true" aria-label="${label}"></button>`;

  /**
   * 生成共用标签编辑区，让新增输入框和标签使用同一换行容器。
   * @param {string} label 字段标签。
   * @param {string} id 常驻输入框的 ID。
   * @param {string} [placeholder] 指示回车提交的输入提示。
   * @returns {string} 带标签和输入框的编辑区标记。
   */
  const tagEditorTpl = (label, id, placeholder = '输入标签后回车') => fieldTpl(label, `
    <div class="chips tag-editor">
      <span class="tag-list"></span>
      <input type="text" class="tag-input" id="${id}" placeholder="${placeholder}" autocomplete="off">
    </div>`, '', id);

  /**
   * 生成视觉工坊，区分原有结果和只在当前服饰或套装内使用的提示词预览。
   * @param {string} prefix 视觉工坊所在面板的 ID 前缀。
   * @param {{description?: string, prompt?: string}} [examples] 画廊的示例结果。
   * @returns {string} 共用视觉工坊的标记。
   */
  const visionWorkshopTpl = (prefix, { description = '', prompt = '' } = {}) => `
    <div class="ai-card">
      <div class="ai-top">
        <span class="ai-title">${icon('ai', 15)}AI 视觉解析与词条生成</span>
        <button class="btn sm solid" data-ui="workshop-generate">${icon('zap', 12)}一键生成</button>
      </div>
      ${fieldTpl('生成预设风格', `<select class="inp" id="${prefix}AIStyle">${Array.from(VISION_STYLES, ([value, label]) => `<option value="${value}">${label}</option>`).join('')}</select>`, '', `${prefix}AIStyle`)}
      ${fieldTpl('附加识图提示要求（可选）', `<input class="inp" id="${prefix}AIInstruction" placeholder="例如：重点描写领口与后背镂空细节，不指定性别...">`, '', `${prefix}AIInstruction`)}
      <label class="ai-vision-row" for="${prefix}AIIncludeImages">
        <span>连同服饰参考图一起多模态识图</span>
        <input type="checkbox" class="sw" role="switch" id="${prefix}AIIncludeImages" checked>
      </label>
    </div>
    <div class="form-group">
      <div class="row"><label class="lbl" for="${prefix}AIDescription">AI 生成世界书描写</label><button class="link" data-ui="workshop-description" data-prefix="${prefix}">↑ 覆盖主描述</button></div>
      <textarea class="inp" id="${prefix}AIDescription" rows="4">${escapeHTML(description)}</textarea>
    </div>
    <div class="form-group">
      <div class="row"><label class="lbl" for="${prefix}AIPrompt">生图插件联动提示词</label><button class="link" data-ui="copy-field" data-field="${prefix}AIPrompt">${icon('copy', 12)}复制</button></div>
      <textarea class="inp mono" id="${prefix}AIPrompt" rows="3">${escapeHTML(prompt)}</textarea>
    </div>
    ${fieldTpl('MOSS 中文生图提示词增强', `<textarea class="inp" id="${prefix}AIMoss" rows="3" data-workshop-preview></textarea>`, '', `${prefix}AIMoss`)}
    ${fieldTpl('NovelAI / SD 英文视觉特征 Tags', `<textarea class="inp mono" id="${prefix}AINovelTags" rows="3" data-workshop-preview></textarea>`, '', `${prefix}AINovelTags`)}
  `;

  /**
   * 生成沿用导航样式的筛选或套装按钮。
   * @param {string} label 已转义的名称。
   * @param {string} count 初始计数文本。
   * @param {string} marker 图标或色点标记。
   * @param {object} [options] 选中状态、色值、套装标识、计数 ID 或筛选键。
   * @returns {string} 带选中状态的按钮标记。
   */
  const navTpl = (label, count, marker, { active = false, color, outfitId, countId, action = 'nav', value } = {}) => `
    <button type="button" class="nav${active ? ' on' : ''}" data-ui="${outfitId ? 'matrix-open-outfit' : action}" aria-pressed="${active}"${outfitId ? ` data-id="${outfitId}"` : ''}${value === undefined ? '' : ` data-value="${escapeHTML(value)}"`}>
      <span class="nav-l"${color ? ` style="color:var(--${color})"` : ''}>${marker}<span>${label}</span></span>
      ${countId || count !== '' ? `<em${countId ? ` id="${countId}"` : ''}>${count}</em>` : ''}
    </button>`;

  /**
   * 生成可用于表单内外的页签按钮，按需声明当前面板。
   * @param {Array<[string, string, string?]>} tabs 面板 ID、标签和可选图标。
   * @param {string} cls 页签按钮样式。
   * @param {string} action 点击事件名称。
   * @param {boolean} [announce] 是否标注控件关联和选中状态。
   * @returns {string} 页签按钮标记。
   */
  const tabsTpl = (tabs, cls, action, announce = false) => tabs.map(([id, label, glyph], index) =>
    `<button type="button" class="${cls}${index === 0 ? ' on' : ''}" data-ui="${action}" data-pane="${id}"${announce ? ` aria-controls="${id}" aria-pressed="${index === 0}"` : ''}>${glyph ? icon(glyph) : ''}${label}</button>`
  ).join('');

  /** 按动作、文案、样式和可选图标生成标准操作按钮。 */
  const actionBtn = (action, label, cls = '', glyph, size = 13) =>
    `<button class="btn${cls ? ` ${cls}` : ''}" data-ui="${action}">${glyph ? icon(glyph, size) : ''}${label}</button>`;

  /** 按文案、样式和可选图标生成沿用关闭动作的演示弹窗按钮。 */
  const dismissBtn = (label, cls = '', glyph, size = 13) =>
    actionBtn('close-modals', label, cls, glyph, size);

  /** 按确认动作、文案、样式和可选图标生成标准的取消与确认按钮组。 */
  const confirmActionsTpl = (label, cls = 'solid', glyph, action = 'close-modals') =>
    `<div class="action-row">${dismissBtn('取消')}${actionBtn(action, label, cls, glyph)}</div>`;

  /** 接收日志分类、标题、时间、摘要和正文，返回演示日志的一行。 */
  const logRowTpl = (kind, title, time, summary, body) =>
    `<div class="log-item"><div class="log-head"><span><span class="log-tag ${kind}">${title}</span> ${time}</span><span>${summary}</span></div><div>${body}</div></div>`;

  /**
   * 生成可折叠的导出筛选组，打开弹窗时再填充最新选项。
   * @param {string} id 筛选组 ID。
   * @param {string} label 筛选组名称。
   * @param {boolean} [open] 是否默认展开。
   * @returns {string} 带有选中状态摘要的筛选容器。
   */
  const exportFilterTpl = (id, label, open = false) => `
    <details class="adv-box io-filter" id="${id}"${open ? ' open' : ''}>
      <summary>
        <span class="io-filter-head"><span>${label}</span></span>
        <span class="io-filter-meta">
          <small class="io-filter-summary"></small>
          <span class="adv-chevron" aria-hidden="true">▾</span>
        </span>
      </summary>
      <fieldset class="io-filter-options" aria-label="${label}"></fieldset>
    </details>`;

  /** 转义服饰输入中的 HTML 字符，返回可插入模板的纯文本或属性值。 */
  const escapeHTML = value => (value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

  /**
   * 读取附加字段中的外链，供搭配台和已有备份记录继续显示当前内容。
   * @param {object} item 当前服饰。
   * @param {string} label 正面视图或背面视图。
   * @returns {string|undefined} 该视图的已保存地址。
   */
  const itemImageUrl = (item, label) => {
    const address = label === '背面视图' ? item.extra.backUrl : item.extra.frontUrl;
    return typeof address === 'string' && isImageUrl(address) ? address : '';
  };

  /**
   * 读取用于展示的图片地址，优先使用已经保存到酒馆的文件。
   * @param {object} item 当前服饰。
   * @param {string} label 正面视图或背面视图。
   * @returns {string} 可显示的图片地址，无图时为空。
   */
  const itemImageAddress = (item, label) => {
    const path = label === '背面视图' ? item.backImg : item.frontImg;
    return path ? imageUrl(path) : itemImageUrl(item, label);
  };

  /**
   * 直接绑定共享缩略图的地址，并提供加载失败时所需的占位图标识。
   * @param {object} item 当前服饰。
   * @returns {string} 画廊、搭配台和选衣列表共用的缩略图标记。
   */
  const itemThumbTpl = item => {
    const address = itemImageAddress(item, '正面视图');
    const fallback = address ? ` data-image-fallback-id="${escapeHTML(item.id)}"` : '';
    return `<img src="${escapeHTML(address || placeholder(item.id, '正面视图'))}"${fallback} loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="">`;
  };

  /**
   * 返回卡片的特征标签标记，供首次渲染和单件更新共用。
   * @param {string[]} tags 当前服饰的特征标签。
   * @returns {string} 已转义的标签标记。
   */
  const cardTagsTpl = tags => tags.map(tag => `<span class="mini-tag">#${escapeHTML(tag)}</span>`).join('');

  /** 返回卡片的归属文案，未知备份值显示原文，空归属显示未指定。 */
  const ownerLabel = owner => ITEM_OWNER_LABELS.get(owner) ?? (owner || '未指定');

  /** @param {object} item 当前单品。 @returns {string} 候选角标的样式与文案键。 */
  const candidateKey = item => item.equippedUser ? (item.equippedChar ? 'both' : 'user') : (item.equippedChar ? 'char' : '');

  /**
   * 返回服饰卡片标记，显示分级及当前选中和批量勾选状态。
   * @param {object} it 当前服饰。
   * @param {string} activeId 当前详情选中的服饰 ID。
   * @param {boolean} checked 是否在批量管理中勾选。
   * @returns {string} 画廊卡片标记。
   */
  const itemCardTpl = (it, activeId, checked) => {
    const candidate = candidateKey(it);
    return `
    <div class="card${it.id === activeId ? ' on' : ''}${checked ? ' batch-checked' : ''}" data-ui="card" data-id="${escapeHTML(it.id)}" data-rating="${escapeHTML(it.rating)}">
      <div class="thumb">
        ${itemThumbTpl(it)}
        <div class="card-top">
          <div class="card-top-l">
            <button class="card-check" data-ui="card-check" aria-label="勾选 ${escapeHTML(it.title)}" aria-pressed="${checked}">${icon('check', 13, 2.5)}</button>
            <span class="eq-status" data-role="candidate-badge" data-owner="${candidate}"${candidate ? '' : ' hidden'}>${CANDIDATE_LABELS.get(candidate) ?? ''}</span>
          </div>
          <div class="card-top-r">
            <span class="pill"><i style="background:${RATING_DOTS.get(it.rating) ?? 'var(--z500)'}"></i>${escapeHTML(it.rating ?? NO_RATING_LABEL)}</span>
            <button class="fav-top-btn ${it.fav ? 'fav' : ''}" data-ui="toggle-fav" aria-label="收藏 ${escapeHTML(it.title)}" aria-pressed="${Boolean(it.fav)}">${icon('star', 13)}</button>
          </div>
        </div>
        <div class="card-hover">
          ${OWNER_SHORTCUTS.map(({ owner, field, label }) =>
            `<button type="button" class="act-eq ${it[field] ? `on-${owner}` : ''}" data-ui="card-owner-${owner}" aria-pressed="${it[field]}">${icon('check', 11, 2.2)}${label}</button>`
          ).join('')}
        </div>
      </div>
      <div class="cmeta">
        <button class="cmeta-t" type="button">${escapeHTML(it.title || '未命名服饰')}</button>
        <div class="cmeta-tags">${cardTagsTpl(it.tags)}</div>
        <div class="cmeta-f">
          <span class="cmeta-classification"><span data-role="card-owner">${escapeHTML(ownerLabel(it.owner))}</span><span data-role="card-category">${it.category ? ` · ${escapeHTML(it.category)}` : ''}</span></span>
          ${it.wearSlot ? `<span class="wear-slot-badge">${escapeHTML(wearSlotLabel(it.wearSlot))}</span>` : ''}
        </div>
      </div>
    </div>`;
  };

  /**
   * 生成带原生键盘操作的单选行，选项的存档键独立于显示文案。
   * @param {string} name 表单中唯一的单选组名。
   * @param {string} title 该行的标题和单选组名称。
   * @param {string[][]} options 按显示顺序排列的稳定键和文案。
   * @returns {string} 设置行标记。
   */
  const sendChoiceRowTpl = (name, title, options) => cfgRowTpl(title, '', `
    <div class="cfg-ctrl send-options" role="radiogroup" aria-label="${title}">
      ${options.map(([key, label]) => `
        <label class="send-option">
          <input type="radio" name="${name}" value="${key}">
          <span>${label}</span>
        </label>`).join('')}
    </div>`);

  // 三个角色模板使用同一组常量说明，切换页签时始终可见。
  const ROLE_TEMPLATE_VARIABLES = [
    ['user', '用户名'], ['charName', '角色名'], ['wearer', '当前所属角色'],
    ['name', '服装名称'], ['description', '描述'], ['wardrobe', '已选穿搭列表'],
    ['outfits', '候选列表'], ['count', '候选数'],
  ];

  /**
   * 生成角色模板编辑器，使同一模式在不同页签中各自保留本次输入。
   * @param {string} id 编辑框 ID，用于关联可见标签。
   * @param {string} label 模式名称。
   * @returns {string} 未绑定存档的多行编辑框标记。
   */
  const roleTemplateFieldTpl = (id, label) =>
    fieldTpl(label, `<textarea class="inp" id="${id}" rows="5"></textarea>`, '', id);

  // 控件持有本次打开设置时的草稿，提交时再按设置分组读取。
  const settingsBody = `
    <form class="settings-layout" id="settingsForm">
      <nav class="settings-nav" aria-label="设置分类">
        ${tabsTpl(SETTINGS_TABS, 's-tab', 'cfg-tab', true)}
      </nav>

      <div class="settings-pane" id="paneApiPresets">
        <section class="cfg-group">
          <div class="cfg-head">
            <h3>功能场景预设绑定</h3>
          </div>
          <div class="role-grid">
            <label class="role-card">
              <span class="role-title">${icon('send', 13)} 额外选衣 API</span>
              <select class="inp" id="settingsSelectApiPreset"></select>
            </label>
            <label class="role-card">
              <span class="role-title">${icon('image', 13)} AI 视觉工坊 API</span>
              <select class="inp" id="settingsVisionApiPreset"></select>
            </label>
          </div>
        </section>

        <section class="cfg-group">
          <h3>预设列表与编辑</h3>
          <div class="preset-bar">
            <select class="inp" id="settingsApiPresetSelect" aria-label="选择正在编辑的 API 预设"></select>
            <div class="preset-actions">
              <button type="button" class="btn sm solid" id="settingsPresetNew">+ 新建</button>
              <button type="button" class="btn sm" id="settingsPresetCopy">复制</button>
              <button type="button" class="btn sm" id="settingsPresetRename">重命名</button>
              <button type="button" class="btn sm danger" id="settingsPresetDelete">删除</button>
            </div>
          </div>
          <div class="cfg-card">
            ${cfgRowTpl('预设名称', '', '<div class="cfg-ctrl"><input class="inp" id="settingsPresetName" aria-label="预设名称"></div>')}
            ${cfgRowTpl('接口协议类型', '', `<div class="cfg-ctrl"><select class="inp" id="settingsProtocol" aria-label="接口协议类型">
              <option value="openai">OpenAI 兼容 (/v1/chat/completions)</option>
              <option value="tavern">复用酒馆当前主 API</option>
              <option value="tavern_preset">复用酒馆 API 预设</option>
            </select></div>`)}
            <div class="cfg-row" id="settingsTavernRow" hidden>
              <div><b>酒馆 API 预设名称</b></div>
              <div class="cfg-ctrl">
                <div class="input-group">
                  <select class="inp" id="settingsTavernPreset" aria-label="酒馆 API 预设名称">
                    <option value="__custom__">手动输入预设名称…</option>
                  </select>
                  <button type="button" class="btn sm" id="settingsReadTavernPresets">读取预设</button>
                </div>
                <input class="inp mono" id="settingsTavernCustom" aria-label="自定义酒馆 API 预设名称" placeholder="输入预设准确名称" hidden>
              </div>
            </div>
            <div class="cfg-row" data-direct-api>
              <div><b>接口地址 (Base URL)</b></div>
              <div class="cfg-ctrl"><input class="inp mono" id="settingsBaseUrl" type="url" aria-label="接口地址"></div>
            </div>
            <div class="cfg-row" data-direct-api>
              <div><b>接口密钥 (API Key)</b><small id="settingsApiKeyNote">密钥将明文保存在酒馆扩展设置中，请勿在公共环境使用</small></div>
              <div class="cfg-ctrl input-group">
                <input class="inp mono" id="settingsApiKey" type="password" autocomplete="off" aria-label="接口密钥" aria-describedby="settingsApiKeyNote" placeholder="sk-…">
                <button type="button" class="icon-btn" id="settingsToggleKey" aria-label="显示或隐藏密钥" aria-controls="settingsApiKey" aria-pressed="false" title="显示或隐藏密钥">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
              </div>
            </div>
            <div class="cfg-row" data-direct-api>
              <div><b>模型名称 (Model)</b></div>
              <div class="cfg-ctrl settings-model-controls">
                <input class="inp mono" id="settingsModel" aria-label="模型名称">
                <select class="inp mono" id="settingsModelList" aria-label="选择已拉取的模型" hidden></select>
              </div>
            </div>
            <div class="test-bar">
              <span class="test-result" role="status"><i aria-hidden="true"></i><span>未测试</span></span>
              <div class="preset-actions">
                <button type="button" class="btn sm" id="settingsFetchModels" data-direct-api>拉取模型</button>
                <button type="button" class="btn sm sky" id="settingsApplyBoth">同时应用到两个场景</button>
                <button type="button" class="btn sm emerald" id="settingsTestConnection">测试连接</button>
              </div>
            </div>
          </div>
        </section>

        <details class="adv-box" id="settingsAdvanced">
          <summary>高级生成参数 <span class="adv-chevron" aria-hidden="true">▾</span></summary>
          ${cfgRowTpl('采样温度 (Temperature)', '', `<div class="cfg-ctrl slider-wrap">
            <input type="range" id="settingsTempRange" min="0" max="2" step="0.05" aria-label="采样温度滑块">
            <input type="number" class="inp mono slider-num" id="settingsTempNumber" min="0" max="2" step="any" aria-label="采样温度">
          </div>`)}
          ${cfgRowTpl('最大回复 Token', '', '<input class="inp mono settings-number" id="settingsMaxTokens" type="number" min="1" step="1" aria-label="最大回复 Token">')}
          ${cfgRowTpl('上下文长度（Token）', '', '<input class="inp mono settings-number" id="settingsContextLength" type="number" min="1" step="1" aria-label="上下文长度">')}
          ${cfgRowTpl('请求超时时间 (秒)', '', '<input class="inp mono settings-number" id="settingsTimeout" type="number" min="1" max="600" step="1" aria-label="请求超时时间">')}
        </details>
      </div>

      <!-- 采用衣柜预设原稿的主体，沿用设置弹窗的外壳，操作按钮仅用于展示。 -->
      <div class="settings-pane" id="paneWardrobePresets" hidden>
        <section class="cfg-group">
          <h3>衣柜配置预设</h3>
          <div class="preset-bar">
            <select class="inp" aria-label="选择正在编辑的衣柜预设">
              <option selected>默认通用配置</option>
              <option>长文沉浸 · 额外 API 自动选衣</option>
              <option>纯手动指定 · 仅发送文字描写</option>
              <option>生图联动 · 附带 MOSS / NovelAI 词条</option>
            </select>
            <div class="preset-actions">
              <button type="button" disabled class="btn sm solid">+ 新建</button>
              <button type="button" disabled class="btn sm">复制</button>
              <button type="button" disabled class="btn sm danger">删除</button>
              <button type="button" disabled class="btn sm">导入预设</button>
              <button type="button" disabled class="btn sm">导出预设</button>
            </div>
          </div>
        </section>
        <section class="cfg-group">
          <h3>预设信息与保存范围</h3>
          <div class="cfg-card">
            <div class="cfg-row">
              <div>
                <b>预设名称</b>
              </div>
              <div class="cfg-ctrl">
                <input class="inp" aria-label="衣柜预设名称" value="默认通用配置">
              </div>
            </div>

            <div class="cfg-row">
              <div>
                <b>预设备注</b>
              </div>
              <div class="cfg-ctrl">
                <input class="inp" aria-label="衣柜预设备注" placeholder="例如：上下文末尾注入，开启额外 API 自动选装">
              </div>
            </div>

            <div class="cfg-row">
              <div>
                <b>包含的设置模块</b>
              </div>
              <div class="cfg-ctrl preset-scope-grid" role="group" aria-label="预设包含的设置模块">
                <label class="scope-chip"><input type="checkbox" checked><span>API 预设绑定</span></label>
                <label class="scope-chip"><input type="checkbox" checked><span>发送内容与位置</span></label>
                <label class="scope-chip"><input type="checkbox" checked><span>排除正文标签</span></label>
                <label class="scope-chip"><input type="checkbox" checked><span>角色描述模板</span></label>
                <label class="scope-chip"><input type="checkbox" checked><span>预设描述 Prompt</span></label>
                <label class="scope-chip"><input type="checkbox"><span>隐私显示与悬浮球</span></label>
              </div>
            </div>

            <div class="test-bar">
              <div class="preset-actions">
                <button type="button" disabled class="btn sm sky">将当前设置保存到此预设</button>
                <button type="button" disabled class="btn sm emerald">加载并应用此预设</button>
              </div>
            </div>
          </div>
        </section>
        <section class="cfg-group">
          <h3>预设内保存的参数摘要</h3>
          <div class="cfg-card">
            <div class="cfg-row">
              <div>
                <b>API 场景绑定</b>
              </div>
              <div class="snapshot-val sky">选衣：DeepSeek-V3 · 识图：OpenAI 多模态</div>
            </div>
            <div class="cfg-row">
              <div>
                <b>发送位置与内容类型</b>
              </div>
              <div class="snapshot-val">用户消息末尾 · 仅文字描述</div>
            </div>
            <div class="cfg-row">
              <div>
                <b>额外 API 运行模式</b>
              </div>
              <div class="snapshot-val emerald">关闭 · 读取前 2 楼及本次输入</div>
            </div>
            <div class="cfg-row">
              <div>
                <b>排除正文标签与模板</b>
              </div>
              <div class="snapshot-val">1 组排除标签 · 6 项自定义描述模板</div>
            </div>
          </div>
        </section>
      </div>

      <div class="settings-pane" id="paneSendContent" hidden>
        <section class="cfg-card" aria-label="发送内容">
          ${sendChoiceRowTpl('sendPosition', '主聊天发送位置', SEND_POSITIONS)}
          ${sendChoiceRowTpl('sendContentType', '发送给 AI 的内容类型', SEND_CONTENT_TYPES)}
          ${cfgRowTpl('自定义提示词', '', `<div class="cfg-ctrl"><button type="button" class="btn" id="settingsJailbreakToggle" aria-expanded="false" aria-controls="settingsJailbreakEditor">${icon('pencil', 14)}破限词</button></div>`)}
          <div class="cfg-row send-prompt-row" id="settingsJailbreakEditor" hidden>
            ${fieldTpl('破限词', '<textarea class="inp" id="settingsJailbreakPrompt" rows="6"></textarea>', '', 'settingsJailbreakPrompt')}
          </div>
          ${sendChoiceRowTpl('sendExtraApi', '额外 API', SEND_EXTRA_API_MODES)}
          ${cfgRowTpl('额外 API 选装读取', '', `<label class="cfg-ctrl send-history">前
            <input class="inp mono settings-number" id="sendHistory" type="text" inputmode="numeric" aria-label="额外 API 选装读取的前文楼层数">
            楼及本次输入
          </label>`)}
          <div class="cfg-row send-prompt-row">
            ${fieldTpl('额外 API 选衣提示词', '<textarea class="inp" id="sendSelectionPrompt" rows="5"></textarea>', '', 'sendSelectionPrompt')}
          </div>
        </section>
      </div>

      <div class="settings-pane" id="paneStoryTags" hidden>
        <section class="cfg-card story-tag-settings" aria-labelledby="storyTagHeading">
          <div class="cfg-group">
            <h3 id="storyTagHeading">排除正文标签</h3>
            <p>例如填写 <code>&lt;2&gt;</code> 和 <code>&lt;/2&gt;</code>，额外 API 选衣时会跳过这两个标签及其中的文字。</p>
          </div>
          <div id="storyTagRows"></div>
          <template id="storyTagRowTemplate">
            <div class="story-tag-row">
              <label class="form-group"><span class="lbl">起始标签</span><input class="inp mono" type="text"></label>
              <label class="form-group"><span class="lbl">结束标签</span><input class="inp mono" type="text"></label>
              <button type="button" class="icon-btn" data-remove-story-tag aria-label="删除这组标签" title="删除这组标签">${icon('trash', 14)}</button>
            </div>
          </template>
          <div><button type="button" class="btn sm" id="addStoryTag">${icon('plus', 13)}添加标签</button></div>
        </section>
      </div>

      <div class="settings-pane" id="paneRoleDescriptions" hidden>
        <div class="seg settings-subtabs" role="group" aria-label="角色描述模板">
          ${tabsTpl(ROLE_DESCRIPTION_TABS, 'role-description-tab', 'role-description-tab', true)}
        </div>
        ${ROLE_DESCRIPTION_TABS.map(([id], index) => {
          const imageMode = id === 'roleImageTemplates';
          return `<div class="cfg-group" id="${id}"${index ? ' hidden' : ''}>
            ${roleTemplateFieldTpl(`${id}Single`, imageMode ? '单套模式 + 图片' : '单套模式模板')}
            ${roleTemplateFieldTpl(`${id}Wardrobe`, imageMode ? '衣柜模式 + 图片' : '衣柜模式模板')}
          </div>`;
        }).join('')}
        <section class="cfg-group" aria-labelledby="roleTemplateVariablesHeading">
          <h3 id="roleTemplateVariablesHeading">模板常量</h3>
          <dl class="role-template-variables">
            ${ROLE_TEMPLATE_VARIABLES.map(([name, description]) =>
              `<div><dt><code>{{${name}}}</code></dt><dd>${description}</dd></div>`
            ).join('')}
          </dl>
        </section>
      </div>

      <div class="settings-pane" id="panePresetDescriptions" hidden>
        <div class="seg settings-subtabs" role="group" aria-label="预设描述分类">
          ${tabsTpl(PRESET_DESCRIPTION_TABS, 'preset-description-tab', 'preset-description-tab', true)}
        </div>
        <div class="cfg-group" id="presetClothingDescriptions">
          ${fieldTpl('整套描述 Prompt', '<textarea class="inp" id="presetOutfitDescription" rows="5"></textarea>', '', 'presetOutfitDescription')}
          ${fieldTpl('单品描述 Prompt', '<textarea class="inp" id="presetItemDescription" rows="5"></textarea>', '', 'presetItemDescription')}
        </div>
        <div class="cfg-group" id="presetImageDescriptions" hidden>
          ${fieldTpl('MOSS 描述 Prompt', '<textarea class="inp" id="presetMossDescription" rows="5"></textarea>', '', 'presetMossDescription')}
          ${fieldTpl('NovelAI / SD 描述 Prompt', '<textarea class="inp" id="presetNovelDescription" rows="5"></textarea>', '', 'presetNovelDescription')}
        </div>
      </div>

      <div class="settings-pane" id="panePrivacyDisplay" hidden>
        <section class="cfg-card" aria-label="隐私显示">
          ${cfgRowTpl('显示悬浮球', '', switchTpl('toggle-fab-visible', 'settingsPreviewFabVisible', '显示悬浮球'))}
          ${cfgRowTpl('自定义悬浮球的图片', '', `<div class="cfg-ctrl fab-image-control">
            <input class="inp" type="file" id="settingsFabImage" accept="image/*" aria-label="自定义悬浮球的图片">
            <button class="btn sm" type="button" data-ui="reset-fab-image">恢复默认图标</button>
          </div>`)}
          ${cfgRowTpl('悬浮球大小', '', `<div class="cfg-ctrl slider-wrap">
            <input type="range" id="settingsFabRange" min="${FAB_SIZE_MIN}" max="${FAB_SIZE_MAX}" step="1" aria-label="悬浮球大小滑块">
            <input type="number" class="inp mono slider-num" id="settingsFabNumber" min="${FAB_SIZE_MIN}" max="${FAB_SIZE_MAX}" step="1" required aria-label="悬浮球大小（像素）">
            <span class="mono" aria-hidden="true">px</span>
          </div>`)}
          ${cfgRowTpl('模糊 R-18 缩略图', '', switchTpl('toggle-blur-r18', 'settingsBlurR18', '模糊 R-18 缩略图'))}
          ${cfgRowTpl('显示特征标签', '', switchTpl('toggle-show-tags', 'settingsShowTags', '显示特征标签'))}
        </section>
      </div>

      <div class="settings-pane" id="paneDisplayStorage" hidden>
        <section class="cfg-group">
          <h3>衣柜存储状态</h3>
          <div class="cfg-card">
            ${cfgRowTpl('已建衣柜总数', '', '<span class="mono" id="storedWardrobeCount"></span>')}
            ${cfgRowTpl('服饰数量', '', '<span class="mono" id="storedItemCount"></span>')}
          </div>
        </section>
      </div>
    </form>`;

  // 样式
  const CSS = `
:host{all:initial}
*{box-sizing:border-box;margin:0;padding:0;-webkit-font-smoothing:antialiased}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:inherit}
input,select,textarea{font:inherit;color:inherit}
[hidden]{display:none!important}
:is(button,summary):focus-visible{outline:2px solid #38bdf8;outline-offset:-2px}
*{scrollbar-width:thin;scrollbar-color:#27272a transparent}

/* 悬浮球 */
.fab-wrap{--z950:#09090b;--z800:#1e1e26;--z700:#292933;--z400:#a1a1aa;--z100:#f4f4f5;--emerald:#34d399;--sans:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;position:fixed;left:var(--fab-left,18px);top:var(--fab-top,auto);bottom:120px;z-index:99980;font:12px/1.4 var(--sans);color:var(--z100);user-select:none;touch-action:none}
/* 去掉原生浮层的居中外观，沿用悬浮球的页面坐标，仅在变大后会越界时向内收。 */
.fab-wrap:popover-open{inset:auto;left:clamp(8px,var(--fab-preview-left),calc(100dvw - var(--fab-size,44px) - 8px));top:clamp(8px,var(--fab-preview-top),calc(100dvh - var(--fab-size,44px) - 8px));margin:0;padding:0;border:0;background:transparent;overflow:visible;pointer-events:none}
.fab-ball{position:relative;display:grid;place-items:center;width:var(--fab-size,44px);height:var(--fab-size,44px);border-radius:14px;overflow:hidden;background:rgba(15,15,20,.92);border:1px solid var(--z700);color:var(--z100);box-shadow:0 10px 28px rgba(0,0,0,.65);cursor:grab;transition:border-color .15s,transform .12s;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.fab-ball:hover{border-color:#52525b;transform:scale(1.04)}
.fab-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.fab-dot{position:absolute;z-index:1;top:6px;right:6px;width:8px;height:8px;border-radius:50%;background:var(--emerald);box-shadow:0 0 8px var(--emerald)}
.fab-dot.off{background:#71717a;box-shadow:none}
.fab-menu{position:absolute;left:54px;bottom:0;width:186px;padding:6px;border-radius:11px;background:rgba(15,15,20,.96);border:1px solid var(--z700);box-shadow:0 16px 40px rgba(0,0,0,.75);display:flex;flex-direction:column;gap:4px;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.fab-wrap.right-side .fab-menu{left:auto;right:54px}
.fab-item{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:8px 10px;border-radius:7px;font-size:12px;color:#e4e4e7}
.fab-item:hover{background:var(--z800);color:#fff}
.fab-item-l{display:flex;align-items:center;gap:8px}
.fab-error{padding:4px 10px;color:var(--z400);font-size:11px}
.fab-badge{padding:1px 6px;border-radius:4px;font-size:10px;font-weight:600;background:rgba(52,211,153,.16);color:var(--emerald)}
.fab-badge.off{background:rgba(255,255,255,.08);color:var(--z400)}

.overlay{
  --z950:#09090b;--z925:#0c0c10;--z900:#121217;--z850:#17171e;--z800:#1e1e26;--z700:#292933;--z600:#3f3f4e;
  --z500:#71717a;--z400:#a1a1aa;--z300:#d4d4d8;--z200:#e4e4e7;--z100:#f4f4f5;--z50:#fafafa;
  --line:#1f1f27;--emerald:#34d399;--sky:#38bdf8;--amber:#fbbf24;--rose:#fb7185;
  --sans:Inter,-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
  --mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  position:fixed;inset:0;z-index:99990;display:grid;background:rgba(0,0,0,.76);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font:13px/1.5 var(--sans);color:var(--z100);color-scheme:dark;
}
.mono{font-family:var(--mono)}
.dim{color:var(--z500)}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.panel{position:fixed;inset:0;display:flex;flex-direction:column;width:100%;max-width:none;height:100dvh;max-height:none;border:0;background:var(--z950);color:inherit;overflow:hidden}
.panel:not([open]),.backdrop:not([open]){display:none}
.panel::backdrop{background:var(--z950)}
/* 提示在原生面板内浮于状态栏上方，避免被模态层挡住，也不拦截面板内的点击。 */
.panel-notice{position:absolute;left:50%;bottom:36px;z-index:3;translate:-50% 0;max-width:calc(100% - 32px);pointer-events:none}
.panel-notice:not(:empty){padding:7px 12px;border:1px solid var(--z700);border-radius:8px;background:var(--z900);color:var(--z100)}
.wardrobe-operation-status{position:absolute;z-index:5;top:50%;left:50%;translate:-50% -50%;padding:9px 14px;border:1px solid var(--z700);border-radius:8px;background:var(--z900);color:var(--z100);white-space:nowrap;pointer-events:none}
.panel[data-busy] > :is(.top,#wsGallery,#wsMatrix),.backdrop[data-busy] > .modal{opacity:.55}
.panel[data-busy],.backdrop[data-busy]{cursor:wait}

/* 基础控件 */
.inp{width:100%;padding:7px 11px;font-size:12px;border-radius:7px;background:var(--z900);border:1px solid var(--z700);color:var(--z100);outline:0;transition:border-color .15s,background .15s}
.inp::placeholder{color:var(--z500)}
.inp:hover{border-color:var(--z600)}
.inp:focus{border-color:var(--z400);background:var(--z950)}
textarea.inp{resize:vertical;line-height:1.6;padding:9px 12px}
select.inp{-webkit-appearance:none;appearance:none;padding-right:28px;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2371717a' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 9px center}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:6px 12px;border-radius:7px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--z900);border:1px solid var(--z700);color:var(--z200);transition:all .15s}
.btn:hover{background:var(--z800);border-color:var(--z600);color:var(--z50)}
.btn.on{background:var(--z800);border-color:var(--z300);color:var(--z50)}
.btn.solid{background:var(--z100);border-color:transparent;color:var(--z950);font-weight:600}
.btn.solid:hover{background:#fff}
.btn.emerald{background:rgba(52,211,153,.13);border-color:rgba(52,211,153,.38);color:var(--emerald)}
.btn.sky{background:rgba(56,189,248,.13);border-color:rgba(56,189,248,.38);color:var(--sky)}
.btn.ghost{background:transparent;border-color:transparent;color:var(--z400)}
.btn.ghost:hover{background:var(--z900);color:var(--z100)}
.btn.danger:hover,.btn.danger-solid{background:rgba(251,113,133,.15);border-color:rgba(251,113,133,.4);color:var(--rose)}
.btn.danger-solid{background:#e11d48;border-color:transparent;color:#fff}
.btn.sm{padding:4px 9px;font-size:11px;border-radius:6px}
:is(.top-r,.toolbar-r,.gallery-management) :is(.btn,.icon-btn):disabled{opacity:.45;cursor:default;pointer-events:none}
.action-row{display:flex;gap:8px}
.icon-btn{display:grid;place-items:center;width:30px;height:30px;border-radius:7px;color:var(--z400);border:1px solid transparent;transition:all .15s;flex:none}
.icon-btn:hover{background:var(--z900);border-color:var(--line);color:var(--z100)}
.icon-btn.sm{width:24px;height:24px;border-radius:5px}
.badge{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:5px;font:11px var(--mono);background:var(--z900);color:var(--z400);border:1px solid var(--line)}
.pill{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:5px;font:500 10px/1.5 var(--mono);color:var(--z100);background:rgba(9,9,11,.82);border:1px solid rgba(255,255,255,.12);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.pill i,.seg i{width:6px;height:6px;border-radius:50%}

/* 顶栏 */
.top{position:relative;display:flex;align-items:center;justify-content:space-between;gap:14px;height:54px;padding:0 16px;border-bottom:1px solid var(--line);background:var(--z950);flex:none}
.top-l,.top-r{display:flex;align-items:center;gap:8px;z-index:2}
.brand{display:flex;align-items:center;gap:8px}
.logo{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:var(--z900);border:1px solid var(--z700);color:var(--z100)}
.brand h1{font-size:13.5px;font-weight:600;white-space:nowrap}
.wb-switcher{display:flex;align-items:center;gap:6px;padding-left:8px;border-left:1px solid var(--line)}
.wb-controls{display:flex;align-items:center;gap:6px;min-width:0}
.wb-select{width:auto;min-width:142px;max-width:100%;padding:5px 26px 5px 9px;font-size:12px;font-weight:500;text-overflow:ellipsis}

.ws-tabs{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:9px;background:#0d0d12;border:1px solid var(--z700)}
.ws-tab{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:6px;font-size:12px;color:var(--z400);transition:all .15s;white-space:nowrap}
.ws-tab:hover{color:var(--z200)}
.ws-tab em,.owner-btn em{font:600 11px var(--mono);color:var(--z500)}
.ws-tab.on{background:#1c1d24;color:var(--z50);font-weight:500;box-shadow:0 1px 3px rgba(0,0,0,.4)}
.ws-tab.on em,.owner-btn.on em{color:var(--emerald)}

.api-pool-dock{
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:1;
  display:flex;align-items:center;gap:12px;padding:5px 14px;border-radius:9px;
  background:var(--z900);border:1px solid var(--z700);white-space:nowrap;
}
.pool-tag{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--z300)}
.pool-tag b{font-family:var(--mono);padding:1px 6px;border-radius:4px;font-size:11px}
.pool-tag b.user{background:rgba(56,189,248,.15);color:var(--sky);border:1px solid rgba(56,189,248,.3)}
.pool-tag b.char{background:rgba(52,211,153,.15);color:var(--emerald);border:1px solid rgba(52,211,153,.3)}

/* 三栏主工作区 */
.cols{display:grid;grid-template-columns:280px minmax(0,1fr) 440px;flex:1;min-height:0}
.side{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--line);background:var(--z950);user-select:none}
.side-sec{padding:12px 12px 8px}
.side-sec + .side-sec{border-top:1px solid var(--line)}
.owner-switch{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3px;border-radius:10px;background:#0d0d12;border:1px solid var(--z700)}
.owner-btn{display:flex;align-items:center;justify-content:center;gap:6px;padding:7px 8px;border-radius:7px;font-size:12px;color:var(--z400);white-space:nowrap;transition:all .15s}
.owner-btn b{font-weight:600}
.owner-btn.on{background:#1c1d24;color:var(--z50)}

.side-h{display:flex;align-items:center;justify-content:space-between;padding:0 6px 6px;font-size:11px;font-weight:600;color:var(--z500)}
.side-h-l{display:inline-flex;align-items:center;gap:6px}
.sec-dot{width:6px;height:6px;border-radius:50%;background:var(--z600)}
.cat-dot{width:9px;height:9px;border-radius:3.5px;flex:none}
/* 两个标签等高，选中下划线留在标签内，右侧入口随页签切换而保持原位。 */
.category-section{flex:1;overflow-y:auto}
.category-section .side-h{gap:8px}
.category-section .icon-btn{flex:none}
.category-tabs{display:flex;gap:5px;min-width:0}
.category-tabs [role="tab"]{padding:6px 7px;border-bottom:2px solid transparent;white-space:nowrap}
.category-tabs [role="tab"]:hover{color:var(--z200)}
.category-tabs [aria-selected="true"]{border-bottom-color:currentColor;color:var(--z100)}
.category-parts{list-style:none}

.nav-list{display:flex;flex-direction:column;gap:2px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:6px 10px;border-radius:7px;font-size:12px;color:var(--z400);transition:all .12s}
.nav:hover{background:var(--z900);color:var(--z200)}
.nav.on{background:var(--z800);color:var(--z50);font-weight:500}
.nav-l{display:flex;align-items:center;gap:9px;min-width:0}
.nav-l span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nav em{font:11px var(--mono);color:var(--z500)}
.matrix-outfit-row{display:flex;align-items:center;gap:4px}
.matrix-outfit-row .nav{flex:1;min-width:0}
.matrix-outfit-row .icon-btn{flex:none;color:var(--z400)}
.matrix-outfit-row .icon-btn:hover{color:var(--rose)}

/* 中栏：单品画廊 */
.mid{display:flex;flex-direction:column;min-width:0;min-height:0;background:var(--z925)}
.toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-bottom:1px solid var(--line);background:var(--z950)}
.search{position:relative;flex:1;min-width:200px;max-width:320px}
.search svg{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--z500);pointer-events:none}
.search .inp{padding-left:32px;padding-right:42px}
.search kbd{position:absolute;right:8px;top:50%;transform:translateY(-50%);padding:1px 5px;border-radius:4px;background:var(--z800);border:1px solid var(--z700);font:10px var(--mono);color:var(--z400)}
.toolbar-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.seg{display:inline-flex;align-items:center;padding:2px;border-radius:8px;background:var(--z900);border:1px solid var(--line);font-size:11px}
.seg button{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:6px;color:var(--z400)}
.seg button.on{background:var(--z700);color:var(--z50);font-weight:500}

.subbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:8px 16px;border-bottom:1px solid var(--line);background:rgba(12,12,16,.75);font-size:11px;color:var(--z500)}
.subbar-l{display:flex;align-items:center;gap:8px;flex:1 1 180px;min-width:0}
.subbar-l b{color:var(--z200);font-weight:600;white-space:nowrap}
.subbar-r,.gallery-management{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.subbar-r{min-width:0}
.subbar-tags{display:flex;align-items:center;gap:5px;overflow-x:auto;flex:1;min-width:0;padding:2px 0}
.tag-pill{display:inline-flex;align-items:center;gap:3px;padding:2px 9px;border-radius:999px;font-size:11px;white-space:nowrap;background:var(--z900);border:1px solid var(--line);color:var(--z400)}
.tag-pill.on{background:var(--z100);border-color:var(--z100);color:var(--z950);font-weight:500}

.gwrap{flex:1;overflow-y:auto;padding:14px 16px 20px;display:flex;flex-direction:column;gap:12px}
.gwrap-bar{position:sticky;top:0;z-index:10;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:9px;background:rgba(18,18,23,.95);border:1px solid var(--emerald);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.gwrap-bar-l,.gwrap-bar-r{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.gwrap-bar-r :is(button,select):disabled{opacity:.45;cursor:default}
.batch-category-form{display:flex;align-items:center;gap:4px}
#batchCategory{width:auto;padding:4px 28px 4px 9px;font-size:11px}
/* 边框线型与颜色同时区分部分选中和全部选中，样式直接跟随读屏状态。 */
.batch-toggle[data-ui="batch-owner-user"]{--batch-accent:var(--sky)}
.batch-toggle[data-ui="batch-owner-char"]{--batch-accent:var(--emerald)}
.batch-toggle[data-ui="batch-fav"]{--batch-accent:var(--amber)}
.batch-toggle:is([aria-pressed="true"],[aria-pressed="mixed"]){border-color:var(--batch-accent);color:var(--batch-accent)}
.batch-toggle[aria-pressed="mixed"]{border-style:dashed}
.batch-toggle[aria-pressed="true"]{background:color-mix(in srgb,var(--batch-accent) 16%,var(--z900))}
.batch-toggle[data-ui="batch-fav"][aria-pressed="true"] svg{fill:currentColor}
.batch-stat{font-size:11.5px;color:var(--z200)}
.batch-stat b{color:var(--emerald);font-family:var(--mono)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:14px}

.card-add{display:flex;flex-direction:column;justify-content:space-between;border-radius:10px;border:1.5px dashed var(--z700);background:linear-gradient(180deg,rgba(24,24,31,.55),rgba(14,14,19,.8));color:var(--z400);transition:all .16s;overflow:hidden;cursor:pointer}
.card-add:hover{border-color:var(--z400);background:var(--z900);color:var(--z100);transform:translateY(-2px)}
.card-add-body{aspect-ratio:3/4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:18px;text-align:center}
.card-add-ic{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:var(--z900);border:1px solid var(--z700);color:var(--z200)}
.card-add:hover .card-add-ic{background:var(--z100);color:var(--z950)}
.card-add-title{font-size:13px;font-weight:600;color:var(--z100)}

/* 隔离卡片内部的布局和样式更新，卡片外部仍按内容自动定高。 */
.card{position:relative;contain:layout style;display:flex;flex-direction:column;border-radius:10px;overflow:hidden;background:var(--z900);border:1px solid var(--line);transition:transform .15s,border-color .15s;cursor:pointer}
.card:hover{border-color:var(--z600);transform:translateY(-2px)}
.card.on{border-color:var(--z100);box-shadow:0 0 0 1px var(--z100)}
.card.batch-checked{border-color:var(--emerald);box-shadow:0 0 0 1.5px var(--emerald)}
/* 缩略图区域由比例或列表固定尺寸撑开，跳过离屏内容的布局与绘制时仍保留原尺寸。 */
.thumb,.p-thumb{content-visibility:auto}
.thumb{position:relative;aspect-ratio:3/4;background:var(--z950);overflow:hidden}
.thumb img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .3s,filter .25s}
.card:hover .thumb img{transform:scale(1.03)}

.gwrap.blur-r18 .card[data-rating="R18"] .thumb img{filter:blur(14px) brightness(.85)}
.gwrap.blur-r18 .card[data-rating="R18"]:hover .thumb img{filter:blur(0)}
.gwrap.hide-tags .cmeta-tags{display:none}

.card-top{position:absolute;top:8px;left:8px;right:8px;display:flex;justify-content:space-between;align-items:flex-start;gap:6px;z-index:2;pointer-events:none}
.card-top-l{display:flex;flex-direction:column;min-width:0;gap:4px;align-items:flex-start;pointer-events:auto}
.eq-status{padding:2px 7px;border-radius:5px;font:700 10px/1.4 var(--sans);box-shadow:0 2px 8px rgba(0,0,0,.4)}
.eq-status[data-owner="user"]{background:var(--sky);color:var(--z950)}
.eq-status[data-owner="char"]{background:var(--emerald);color:var(--z950)}
.eq-status[data-owner="both"]{background:#c4b5fd;color:var(--z950)}
.card-check{display:none;place-items:center;width:24px;height:24px;border-radius:6px;background:rgba(9,9,11,.85);border:1.5px solid rgba(255,255,255,.35);color:transparent}
.gwrap.batch-mode .card-check{display:grid}
.gwrap.batch-mode .eq-status{display:none}
.card.batch-checked .card-check{background:var(--emerald);border-color:var(--emerald);color:var(--z950)}
.card-top-r{display:flex;flex-shrink:0;align-items:center;gap:5px;pointer-events:auto}
.fav-top-btn{display:grid;place-items:center;width:26px;height:26px;border-radius:6px;background:rgba(9,9,11,.82);border:1px solid rgba(255,255,255,.14);color:var(--z400)}
.fav-top-btn.fav{color:var(--amber);border-color:rgba(251,191,36,.45);background:rgba(251,191,36,.12)}
.fav-top-btn.fav svg{fill:var(--amber)}

.card-hover{position:absolute;inset:auto 8px 8px 8px;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:5px;border-radius:8px;background:rgba(9,9,11,.9);border:1px solid rgba(255,255,255,.14);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;transform:translateY(6px);transition:all .16s;z-index:2}
.card:hover .card-hover{opacity:1;transform:none}
.card:focus-within .card-hover{opacity:1;transform:none}
.card-hover .act-eq{display:flex;align-items:center;justify-content:center;gap:4px;padding:6px 4px;border-radius:5px;background:var(--z800);color:var(--z200);font-size:11px;font-weight:600;border:1px solid var(--z700)}
.card-hover .act-eq.on-user{background:rgba(56,189,248,.2);border-color:var(--sky);color:var(--sky)}
.card-hover .act-eq.on-char{background:rgba(52,211,153,.2);border-color:var(--emerald);color:var(--emerald)}
.card-hover .act-eq[aria-pressed="false"] svg{visibility:hidden}

.cmeta{display:flex;flex-direction:column;gap:6px;padding:10px 11px;background:var(--z950);border-top:1px solid var(--line)}
.cmeta-t{font-size:12.5px;font-weight:500;color:var(--z100);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cmeta-tags{display:flex;gap:4px;overflow:hidden;white-space:nowrap}
.mini-tag{padding:1px 5px;border-radius:4px;font-size:10px;background:var(--z900);color:var(--z400);border:1px solid var(--line)}
.cmeta-f{display:flex;justify-content:space-between;align-items:center;gap:6px;min-width:0;font-size:11px;color:var(--z500)}
.cmeta-classification{min-width:0;overflow-wrap:anywhere}
.wear-slot-badge{flex:none;max-width:50%;padding:2px 7px;border:1px solid var(--line);border-radius:5px;background:var(--z900);color:var(--z300);font-size:10px;overflow-wrap:anywhere}

/* 列表布局与网格共用卡片节点。 */
.grid.list{grid-template-columns:1fr;gap:8px}
.grid.list .card-add{flex-direction:row;align-items:center;padding:10px 14px}
.grid.list .card-add-body{aspect-ratio:auto;flex-direction:row;padding:0;gap:12px;text-align:left}
.grid.list .card-add-ic{width:36px;height:36px}
.grid.list .card-top,.grid.list .card-hover{display:none}
.grid.list .card{flex-direction:row;align-items:center;padding:8px 12px;gap:14px}
.grid.list .thumb{width:48px;height:64px;aspect-ratio:auto;border-radius:6px;flex:none}
.grid.list .cmeta{flex:1;min-width:0;border-top:0;padding:0;background:none;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between}
.grid.list .cmeta-f{margin-inline-start:auto}
.gwrap.batch-mode .grid.list .card{padding-left:42px}
.gwrap.batch-mode .grid.list .card-top{display:flex;inset:8px auto auto 8px}
.gwrap.batch-mode .grid.list .card-top-r{display:none}

/* 右栏属性面板 */
.insp{display:flex;flex-direction:column;min-height:0;border-left:1px solid var(--line);background:var(--z950)}
.insp-h{display:flex;align-items:center;justify-content:space-between;gap:8px;height:46px;padding:0 16px;border-bottom:1px solid var(--line);flex:none}
.insp-h-l,.insp-h-r,.insp-f-r{display:flex;align-items:center;gap:8px}
.insp-h .back{display:none}
.gallery-empty{margin:0;color:var(--z400);font-size:13px}
.io-summary{white-space:pre-wrap;overflow-wrap:anywhere;color:var(--z300)}
:is(#modalIO,#modalInspectorLeave,#modalConfirm,#modalApiPresetDelete):modal{overscroll-behavior:contain}
:is(#modalIO,#modalInspectorLeave,#modalConfirm,#modalApiPresetDelete)::backdrop{overflow:hidden;overscroll-behavior:contain}
.unsaved-dot{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--amber)}
.unsaved-dot::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--amber)}
.insp-b{flex:1;overflow-y:auto;padding:14px 16px 18px;display:flex;flex-direction:column;gap:14px}

.insp-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:10px;background:#0d0d12;border:1px solid var(--z700);flex:none}
.insp-tab{padding:7px 6px;border-radius:7px;font-size:12px;font-weight:500;color:var(--z400);text-align:center;white-space:nowrap;transition:all .15s}
.insp-tab:hover{color:var(--z200)}
.insp-tab.on{background:#1c1d24;color:var(--z50);font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.45)}
.insp-pane{display:flex;flex-direction:column;gap:15px}

.hero-media{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:10px;border-radius:10px;background:var(--z900);border:1px solid var(--line)}
.media-slot{display:flex;flex-direction:column;gap:7px;padding:8px;border-radius:8px;background:var(--z950);border:1px solid var(--line)}
.slot-head{display:flex;align-items:center;justify-content:space-between;font-size:11px}
.slot-head b{font-weight:600;color:var(--z200)}
/* 中央按钮独立于缩略图的放大点击区。支持悬停的设备在鼠标移入或键盘聚焦时才显示按钮。 */
.slot-image{position:relative}
.slot-upload.btn{position:absolute;top:50%;left:50%;translate:-50% -50%;max-width:calc(100% - 12px);white-space:nowrap;background:rgba(9,9,11,.9);border-color:var(--z500);color:var(--z100)}
.slot-upload.btn:hover{background:var(--z800);border-color:var(--z300)}
@media (hover:hover){
  /* 隐藏时让点击落到缩略图，保留按钮的键盘焦点与触屏入口。 */
  .slot-upload.btn{opacity:0;pointer-events:none}
  .slot-image:is(:hover,:has(:focus-visible)) .slot-upload.btn{opacity:1;pointer-events:auto}
}
.slot-thumb{display:block;width:100%;aspect-ratio:3/4;border-radius:6px;overflow:hidden;background:var(--z900);border:1px solid var(--z700);cursor:zoom-in}
.slot-thumb:hover{border-color:var(--z500)}
.slot-thumb:focus-visible{outline-offset:2px}
.slot-thumb img,.m-slot-body img,.p-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.slot-actions{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px}
.slot-actions .link{white-space:nowrap}
.slot-actions .link:disabled{opacity:.45;cursor:default}
.slot-link-field{display:grid;min-width:0}
.slot-link-field > *{grid-area:1/1}
.slot-url{min-width:0;font-size:11px;padding:5px 8px;border-radius:999px}
.slot-url[aria-invalid="true"]{border-color:var(--red)}
/* 显示名只覆盖文字层，聚焦后原输入框继续提供完整地址和编辑操作。 */
.slot-link-name{display:flex;align-self:center;min-width:0;margin-inline:9px;color:var(--z100);font-size:11px;white-space:nowrap;pointer-events:none}
.slot-link-name > :first-child{min-width:0;overflow:hidden;text-overflow:ellipsis}
.slot-link-name > :last-child{flex:none}
.slot-link-field:has(.slot-link-name:not([hidden])) .slot-url:not(:focus,[aria-invalid="true"]){color:transparent}
.slot-url:is(:focus,[aria-invalid="true"]) + .slot-link-name{visibility:hidden}
.inspector-drop-hint{grid-column:1/-1;padding:8px;border:1px dashed var(--z700);border-radius:8px;color:var(--z400);font-size:12px;text-align:center}

.form-group{display:flex;flex-direction:column;gap:6px;min-width:0}
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.lbl{font-size:12px;font-weight:500;color:var(--z300)}
/* 四个分级共用一组列宽，窄面板改为两列以保留完整标签。 */
.rating-picker{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.rp-btn{display:flex;align-items:center;justify-content:center;gap:6px;padding:7px 8px;border-radius:7px;font:500 11px var(--mono);background:var(--z900);border:1px solid var(--z700);color:var(--z400)}
.rp-btn i{width:7px;height:7px;border-radius:50%}
.rp-btn.on{background:var(--z800);border-color:var(--z200);color:var(--z50)}

.chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:7px;border-radius:7px;background:var(--z900);border:1px solid var(--z700)}
.chip{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:5px;font-size:11px;background:var(--z800);color:var(--z200);border:1px solid var(--z700)}
.chip.all-chip{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.35);color:var(--emerald);font-weight:500}
.chip button{color:var(--z500);display:grid;place-items:center}
.chip button:hover{color:var(--z100)}
/* 标签和常驻输入框共用一条可换行的编辑区，长标签不会撑宽详情。 */
.tag-list{display:contents}
.tag-chip{display:inline-grid;grid-template-columns:minmax(0,auto) auto;max-width:100%;min-width:0}
.tag-chip .tag-name{grid-area:1/1;display:block;color:var(--z200);min-width:0;overflow-wrap:anywhere;text-align:left}
.tag-chip .tag-name:hover{color:var(--z50)}
/* 编辑时保留标签占位，失焦关闭输入框不会挪走即将点击的相邻控件。 */
.tag-name.is-editing{visibility:hidden}
.tag-chip [data-tag-action="remove"]{grid-area:1/2}
.tag-editor input{min-width:0;max-width:100%;border:0;background:transparent;color:var(--z100);font-size:11px}
.tag-editor input:focus-visible{outline:1px solid var(--sky);outline-offset:2px;border-radius:2px}
.tag-editor input::placeholder{color:var(--z400)}
.tag-editor .tag-input{flex:1 1 112px;padding:2px 4px}
.tag-editor .tag-edit{grid-area:1/1;width:0;min-width:100%}

.ai-card{display:flex;flex-direction:column;gap:12px;padding:14px;border-radius:11px;background:#0e0e13;border:1px solid var(--z700)}
.ai-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.ai-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--z100)}
.ai-vision-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px solid var(--line);font-size:12px;color:var(--z400)}
.link{display:inline-flex;align-items:center;gap:4px;font-size:11px;color:var(--z400)}
.link:hover{color:var(--z50);text-decoration:underline}

.insp-f{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px;border-top:1px solid var(--line);background:var(--z950);flex:none}

/* 穿戴矩阵与套装预览 */
.matrix-mid{flex:1;overflow-y:auto;padding:20px 24px;display:flex;flex-direction:column;gap:18px;background:var(--z925)}
.matrix-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}
.matrix-head h2{font-size:15px;font-weight:600;color:var(--z100)}
.matrix-head .action-row{flex-wrap:wrap}
.matrix-jump{display:none}
.matrix-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.m-slot{display:flex;flex-direction:column;border-radius:10px;padding:10px;background:var(--z950);border:1px solid var(--line);cursor:pointer;transition:border-color .15s,transform .15s;position:relative}
.m-slot:hover{border-color:var(--z400);transform:translateY(-2px)}
.m-slot.active{border-color:rgba(52,211,153,.45)}
.m-slot-top{display:flex;align-items:center;justify-content:space-between;gap:6px;font:11px var(--mono);color:var(--z400);margin-bottom:8px}
.m-slot-top span{min-width:0;overflow-wrap:anywhere}
.m-slot-top button{flex:none}
.m-slot-body{aspect-ratio:3/4;border-radius:7px;background:var(--z900);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--z400);position:relative;overflow:hidden}
.m-slot.empty .m-slot-body{border-style:dashed;background:rgba(15,15,20,.5)}
.m-slot-hover{position:absolute;inset:0;background:rgba(9,9,11,.74);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;opacity:0;transition:opacity .15s;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.m-slot:is(:hover,:focus-within) .m-slot-hover{opacity:1}
.m-slot-foot{margin-top:9px;font-size:12px;font-weight:500;color:var(--z200);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.m-slot.empty .m-slot-foot{color:var(--z600)}
#matrixActiveList b,#matrixActiveList small{overflow-wrap:anywhere}
#matrixActiveList .cfg-row>div{min-width:0}
#wsMatrix .btn:disabled{opacity:.45;cursor:default}

/* 槽位选衣弹窗 */
.picker-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--line)}
.picker-wardrobe{flex:0 1 180px;min-width:130px}
.picker-cats{display:flex;align-items:center;gap:6px;overflow-x:auto;padding:2px 0}
.picker-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(152px,1fr));gap:12px;max-height:52dvh;overflow-y:auto;padding:4px 2px}
.p-card{display:flex;flex-direction:column;border-radius:9px;overflow:hidden;background:var(--z900);border:1px solid var(--line);cursor:pointer;transition:all .15s;position:relative}
.p-card:hover{border-color:var(--z300);transform:translateY(-2px)}
.p-card.equipped{border-color:var(--emerald);box-shadow:0 0 0 1.5px var(--emerald)}
.p-thumb{position:relative;aspect-ratio:3/4;background:var(--z950)}
.p-badge{position:absolute;top:7px;left:7px;padding:2px 6px;border-radius:4px;background:var(--emerald);color:var(--z950);font:700 10px var(--sans)}
.p-meta{padding:8px 10px;display:flex;flex-direction:column;gap:4px;background:var(--z950);border-top:1px solid var(--line)}
.p-meta b{font-size:12px;font-weight:500;color:var(--z100);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.p-meta small{font-size:11px;color:var(--z500);display:flex;justify-content:space-between}
.p-wardrobe{font-size:11px;color:var(--z400);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* 两类分类共用同一套管理行，长列表由弹窗正文滚动，新增入口留在底栏。 */
.category-modal{max-height:calc(100dvh - 32px)}
.cat-mgr-toolbar,.cat-mgr-toolbar label,.cat-mgr-add{display:flex;align-items:center;gap:8px}
.cat-mgr-toolbar{justify-content:space-between}
.cat-mgr-toolbar input,.cat-mgr-check{accent-color:var(--sky)}
.cat-mgr-toolbar .btn:disabled{opacity:.45;cursor:default}
.cat-mgr-list{display:grid;gap:6px;list-style:none}
.cat-mgr-list:empty{display:none}
.cat-mgr-row{display:grid;align-items:center;grid-template-columns:26px auto minmax(0,1fr) auto auto;gap:8px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--z900)}
.cat-mgr-row .inp,.cat-mgr-add .inp{min-width:0}
.cat-mgr-row .inp{padding:6px 8px}
.cat-mgr-count{min-width:36px;text-align:right;font:12px var(--mono);color:var(--z400)}
.cat-mgr-count:empty{min-width:0}
.cat-mgr-row .icon-btn:hover{color:var(--rose)}
.cat-mgr-color{width:26px;height:26px;padding:4px;border:1px solid var(--z600);border-radius:7px;background:var(--z950);cursor:pointer}
.cat-mgr-color::-webkit-color-swatch-wrapper{padding:0}
.cat-mgr-color::-webkit-color-swatch{border:0;border-radius:3px}
.cat-mgr-color::-moz-color-swatch{border:0;border-radius:3px}
.cat-mgr-empty{text-align:center;padding:20px 0;color:var(--z400)}
.cat-mgr-add{width:100%}
.cat-mgr-add .btn{flex:none}

.io-modal{width:min(640px,100%);max-height:88dvh}
.io-home,.io-pane{display:flex;flex-direction:column;gap:12px}
.io-tabs,.wm-tabs{display:grid;grid-template-columns:1fr 1fr;width:100%}
.io-tabs button,.wm-tabs button{justify-content:center;gap:6px;padding:6px 10px;font-size:12px}
.io-filters{display:grid;gap:8px}
.io-filter summary{font-size:12.5px;font-weight:500;color:var(--z100)}
.io-filter-head,.io-filter-meta{display:inline-flex;align-items:center;gap:8px}
.io-filter-summary{font-size:11px;font-weight:500;color:var(--z400);padding:1px 7px;border-radius:999px;background:var(--z900);border:1px solid var(--line)}
.io-filter-summary.has-selection{border-color:rgba(56,189,248,.35);background:rgba(56,189,248,.12);color:var(--sky)}
.io-filter-options{display:flex;flex-wrap:wrap;align-items:center;gap:6px;max-height:13.5em;overflow-y:auto;margin:0;padding:10px 14px 12px;border:0;min-inline-size:0}
.io-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid var(--z700);border-radius:7px;background:var(--z900);color:var(--z300);font-size:12px;line-height:1.3;cursor:pointer;transition:border-color .15s,background .15s,color .15s;overflow-wrap:anywhere}
.io-chip:hover{border-color:var(--z500);color:var(--z100)}
.io-chip:has(input:checked){border-color:var(--sky);background:rgba(56,189,248,.12);color:var(--z50);font-weight:500}
.io-chip-master:has(input:checked){border-color:var(--emerald);background:rgba(52,211,153,.12)}
.io-chip input{accent-color:var(--sky);flex:none}
.io-chip-master input{accent-color:var(--emerald)}
.io-filter-reset{margin-inline-start:auto;font-size:11px;color:var(--sky)}
.io-compression{cursor:pointer}
.io-count{font-size:12px;font-weight:500;color:var(--z200)}
.io-count.is-warning{color:var(--amber)}
.io-export-bar .btn:disabled{opacity:.45;cursor:not-allowed;pointer-events:none}
.io-acts{display:flex;flex-wrap:wrap;gap:8px}
.io-dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:34px 20px;border-radius:11px;border:1.5px dashed var(--z600);background:linear-gradient(180deg,rgba(24,24,31,.45),rgba(14,14,19,.8));text-align:center;transition:border-color .15s,background .15s}
.io-dropzone.dragover{border-color:var(--sky);background:rgba(56,189,248,.08)}
.io-drop-ic{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:var(--z900);border:1px solid var(--z700);color:var(--z200)}
.io-dropzone.dragover .io-drop-ic{border-color:var(--sky);color:var(--sky)}
.io-drop-title{font-size:13.5px;font-weight:600;color:var(--z100)}
.io-drop-hint{font-size:11.5px;color:var(--z400)}
.io-dropzone .io-acts{margin-top:4px;justify-content:center}
.io-prompt-page{display:flex;flex-direction:column}
.io-prompt-head{display:flex;align-items:flex-start;gap:12px;padding:16px}
.io-prompt-head h4{font-size:13.5px;font-weight:600;color:var(--z100);margin-bottom:3px}
.io-prompt-ic{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:8px}
.io-prompt-ic.warn{background:rgba(251,191,36,.14);color:var(--amber);border:1px solid rgba(251,191,36,.3)}
.io-prompt-foot{justify-content:space-between}
.io-missing-list{list-style:none;display:flex;flex-direction:column;gap:4px;max-height:14em;overflow-y:auto;padding:0 16px 14px;font-size:12px;color:var(--z300)}
.io-missing-list li{padding:5px 9px;border-radius:6px;background:var(--z900);border:1px solid var(--line);overflow-wrap:anywhere}
@media (max-width:480px){
  .io-prompt-foot{flex-direction:column;align-items:stretch}
  .io-prompt-foot .io-acts{justify-content:flex-end}
}

/* 弹窗与设置通用样式 */
.status{display:flex;align-items:center;justify-content:space-between;height:28px;padding:0 16px;border-top:1px solid var(--line);background:var(--z950);font-size:11px;color:var(--z500);flex:none}
.status-l,.status-r{display:flex;align-items:center;gap:16px}
.backdrop{position:fixed;inset:0;display:grid;place-items:center;width:100%;height:100%;max-width:none;max-height:none;padding:16px;border:0;background:rgba(0,0,0,.74);color:inherit;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.modal{width:min(580px,100%);border-radius:12px;overflow:hidden;background:var(--z950);border:1px solid var(--z700);box-shadow:0 24px 64px rgba(0,0,0,.78);display:flex;flex-direction:column}
.modal.sm{width:min(420px,100%);max-height:calc(100dvh - 32px)}
.modal.lg{width:min(820px,96vw);max-height:88dvh}
/* 导入导出弹窗的筛选列表可展开，网格宽度仍需受外层留白约束。 */
#modalIO{grid-template-columns:minmax(0,1fr)}
#modalIO .modal{max-width:100%}
.modal-h{display:flex;align-items:center;justify-content:space-between;height:48px;padding:0 16px;border-bottom:1px solid var(--line);flex:none}
.modal-b{padding:16px;display:flex;flex-direction:column;gap:14px;overflow-y:auto}
.modal-f{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px;border-top:1px solid var(--line);background:var(--z925);flex:none}
/* 导入窗口查重时切换为紧凑布局，为四个操作留出一行空间。 */
.io-duplicates .modal{width:min(490px,100%);background:var(--z925)}
.io-duplicates .modal-h{height:auto;padding:10px 14px 0;border:0}
.io-duplicates .modal-h .icon-btn{display:none}
.io-duplicates .modal-b{padding:8px 14px 12px}
.io-duplicates .io-summary{font-size:13px;line-height:1.5}
.io-duplicates .io-acts{margin-top:10px;justify-content:center}
/* 气泡在滚动区外定位，字段错误就近显示，整项操作的结果显示在底栏上方。 */
.modal-toast-slot{position:relative;z-index:1;flex:none}
.modal-toast{position:absolute;bottom:10px;left:50%;translate:-50% 0;display:flex;align-items:center;gap:8px;width:max-content;max-width:min(390px,calc(100% - 20px));padding:7px 9px;border:1px solid var(--z700);border-radius:9px;background:var(--z900);box-shadow:0 6px 20px rgba(0,0,0,.55)}
.modal-toast:not([data-kind]),.modal-toast[data-offscreen]{opacity:0;pointer-events:none}
.toast-icon,.modal-toast .toast-dismiss{display:none}
.toast-icon{flex:none;place-items:center;width:28px;height:28px;border-radius:8px}
.modal-toast[data-kind="error"] .toast-error{display:grid;width:20px;height:20px;border-radius:50%;background:#be123c;color:#fff}
.modal-toast[data-kind="error"]:not([data-anchored]) .toast-dismiss{display:grid}
.modal-toast[data-anchored]{top:var(--toast-top);bottom:auto;left:var(--toast-left);translate:none;pointer-events:none}
.modal-toast[data-anchored]::before{content:"";position:absolute;top:-6px;left:var(--toast-arrow);width:10px;height:6px;background:var(--z300);clip-path:polygon(50% 0,100% 100%,0 100%)}
.modal-toast[data-above]::before{top:auto;bottom:-6px;transform:rotate(180deg)}
.modal-toast[data-kind="success"]{pointer-events:none}
.modal-toast[data-kind="success"] .toast-success{display:grid;background:rgba(52,211,153,.12);color:var(--emerald)}
.toast-copy{min-width:0;overflow-wrap:anywhere;font-weight:500}
.inp[aria-invalid="true"],.wardrobe-group-member:has(input[aria-invalid="true"]){border-color:var(--rose);box-shadow:0 0 0 2px rgba(251,113,133,.2)}
@media (prefers-reduced-motion:no-preference){
  .modal-toast[data-kind]{animation:modal-toast-in .16s ease-out}
  @keyframes modal-toast-in{from{opacity:0;transform:translateY(-6px)}}
}
.add-form-col{display:flex;flex-direction:column;gap:12px}
/* 按参考图拉宽弹窗，宽屏上表单与双图预览约为四比三，卡片沿用原样式。 */
.add-outfit-modal{container:add-outfit / inline-size;inline-size:min(1120px,100%);max-block-size:min(88dvh,calc(100dvh - 32px))}
.add-outfit-layout{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,3fr);gap:16px;align-items:start}
/* 占位入口沿用其他禁用操作的外观，避免和可用的保存按钮混淆。 */
#addOutfitGenerate:disabled{opacity:.45;cursor:default;pointer-events:none}
.add-outfit-layout .two-col{grid-template-columns:repeat(2,minmax(0,1fr))}
/* 居中提示与缩略图共用画框，聚焦后可以把剪贴板图片粘贴到当前视图。 */
.add-outfit-preview-frame{display:grid;grid-template:minmax(0,1fr) / minmax(0,1fr);place-items:center;color:var(--z400);text-align:center;cursor:default}
.add-outfit-preview-frame img{object-fit:contain}
.add-outfit-preview-frame:focus-visible{outline:2px solid var(--sky)}
.add-outfit-preview-status{padding:4px;font-size:11px}
.add-outfit-previews .slot-head{gap:4px;flex-wrap:wrap}
.add-outfit-previews .slot-head .link:disabled{opacity:.45;cursor:default}
/* 较窄时整组预览换到表单下方，卡片仍并排，方便对照。 */
@container add-outfit (max-width:42rem){
  .add-outfit-layout{grid-template-columns:minmax(0,1fr)}
  .add-outfit-previews{inline-size:min(100%,400px);justify-self:center}
}
/* 最窄的屏幕让链接占满卡片底栏，给地址及移除按钮各留一行。 */
@container add-outfit (max-width:24rem){
  .rating-picker{grid-template-columns:repeat(2,minmax(0,1fr))}
  .add-outfit-previews .slot-actions{grid-template-columns:minmax(0,1fr);justify-items:start}
}
.combine-list{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:220px;overflow-y:auto;padding:4px}
.combine-item{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;background:var(--z900);border:1px solid var(--line);cursor:pointer}
.combine-item.on{border-color:var(--emerald);background:rgba(52,211,153,.08)}
.combine-item img{width:32px;height:42px;border-radius:4px;object-fit:cover}
.combine-item-info{min-width:0;flex:1}
.combine-item-info b{display:block;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.combine-item-info small{font-size:11px;color:var(--z500)}
.log-list{display:flex;flex-direction:column;gap:8px;max-height:56dvh;overflow-y:auto}
.log-item{display:flex;flex-direction:column;gap:5px;padding:10px 12px;border-radius:8px;background:var(--z900);border:1px solid var(--line);font-size:12px}
.log-head{display:flex;align-items:center;justify-content:space-between;font:11px var(--mono);color:var(--z400)}
.log-tag{padding:1px 6px;border-radius:4px;font-size:10px;font-weight:600}
.log-tag.req{background:rgba(56,189,248,.15);color:var(--sky)}
.log-tag.pick{background:rgba(52,211,153,.15);color:var(--emerald)}
.log-tag.inj{background:rgba(251,191,36,.15);color:var(--amber)}
/* 设置弹窗固定外框，只滚动当前页签内容，切换页签时底栏位置保持稳定。 */
.settings-modal{width:min(860px,100%);height:min(680px,90dvh,calc(100dvh - 32px))}
.settings-modal .modal-b{flex:1;min-height:0;padding:0;overflow:hidden}
.settings-layout{display:grid;grid-template-columns:205px minmax(0,1fr);flex:1;min-height:0}
.settings-nav{padding:12px 10px;border-right:1px solid var(--line);background:var(--z925);display:flex;flex-direction:column;gap:4px;overflow:auto}
.s-tab{display:flex;align-items:center;gap:8px;width:100%;padding:8px 10px;border-radius:7px;font-size:12px;color:var(--z400)}
.s-tab svg{flex:none}
.s-tab:hover{background:var(--z900);color:var(--z200)}
.s-tab.on{background:var(--z800);color:var(--z50);font-weight:500}
.settings-pane{min-width:0;min-height:0;padding:18px 20px;overflow-y:auto;display:flex;flex-direction:column;gap:16px}
.settings-subtabs{align-self:flex-start;flex:none;max-width:100%;flex-wrap:wrap}
/* 常量与含义成组换行，窄屏下仍能按顺序浏览。 */
.role-template-variables{display:flex;flex-wrap:wrap;gap:6px 14px;color:var(--z300);font-size:11px}
.role-template-variables>div{display:flex;flex-wrap:wrap;gap:4px 6px}
.role-template-variables code{color:var(--z100)}
.cfg-group{display:flex;flex-direction:column;gap:8px;flex:none}
.cfg-group h3{font-size:13px;font-weight:600}
.cfg-group p{font-size:11px;color:var(--z400)}
.cfg-head,.preset-actions,.input-group,.test-bar,.test-result,.slider-wrap{display:flex;align-items:center;gap:8px}
.cfg-head,.test-bar{justify-content:space-between;flex-wrap:wrap}
.role-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.role-card{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:10px;background:#0e0e13;border:1px solid var(--z700)}
.role-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600}
.role-card:first-child .role-title svg{color:var(--sky)}
.role-card:last-child .role-title svg{color:var(--emerald)}
.preset-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 14px;border:1px solid var(--z700);border-radius:10px;background:var(--z900)}
.preset-bar .inp{flex:1 1 225px;min-width:0}
.preset-actions{flex-wrap:wrap;gap:6px}
.settings-modal .btn:disabled{opacity:.5;cursor:default;pointer-events:none}
/* 衣柜预设原稿的多选模块和摘要样式限定在对应页内。 */
#paneWardrobePresets .preset-scope-grid{display:flex;flex-wrap:wrap;gap:6px}
#paneWardrobePresets .scope-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border:1px solid var(--z700);border-radius:7px;background:var(--z900);color:var(--z300);font-size:11.5px;cursor:pointer}
#paneWardrobePresets .scope-chip:has(input:checked){border-color:var(--emerald);background:rgba(52,211,153,.08);color:var(--z50)}
#paneWardrobePresets .scope-chip input{accent-color:var(--emerald);flex:none}
#paneWardrobePresets .test-bar{justify-content:flex-end}
#paneWardrobePresets .snapshot-val{padding:3px 8px;border:1px solid var(--line);border-radius:6px;background:var(--z900);color:var(--z200);font-size:11.5px}
#paneWardrobePresets .snapshot-val.sky{border-color:rgba(56,189,248,.28);background:rgba(56,189,248,.08);color:var(--sky)}
#paneWardrobePresets .snapshot-val.emerald{border-color:rgba(52,211,153,.28);background:rgba(52,211,153,.08);color:var(--emerald)}
.cfg-ctrl{width:290px;max-width:100%;min-width:0}
.cfg-ctrl .inp{min-width:0}
.settings-model-controls{display:grid;gap:8px}
.fab-image-control{display:flex;align-items:center;gap:8px}
.fab-image-control .inp{flex:1}
.fab-image-control .btn{flex:none;white-space:nowrap}
.settings-number{width:84px;text-align:center}
.test-bar{padding:12px 15px;border-top:1px solid var(--line);background:var(--z900)}
.test-result{font-size:11.5px;color:var(--z400)}
.test-result i{width:8px;height:8px;border-radius:50%;background:var(--z500)}
.test-result[data-state="pending"]{color:var(--sky)}
.test-result[data-state="success"]{color:var(--emerald)}
.test-result[data-state="error"]{color:var(--rose)}
.test-result:is([data-state="pending"],[data-state="success"],[data-state="error"]) i{background:currentColor}
.adv-box{flex:none;border-radius:10px;background:#0e0e13;border:1px solid var(--z700);overflow:hidden}
.adv-box summary{display:flex;align-items:center;justify-content:space-between;gap:8px;list-style:none;padding:11px 15px;cursor:pointer}
.adv-box summary::-webkit-details-marker{display:none}
.adv-box summary:hover{background:var(--z900)}
.adv-box[open] summary{border-bottom:1px solid var(--line)}
.adv-box[open] .adv-chevron{transform:rotate(180deg)}
.slider-wrap input[type="range"]{flex:1;min-width:0;accent-color:var(--z100)}
.slider-wrap .slider-num{width:70px;text-align:center}
.cfg-card{border-radius:10px;background:#0e0e13;border:1px solid var(--z700);overflow:hidden}
.cfg-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 16px}
.cfg-row + .cfg-row{border-top:1px solid var(--line)}
.cfg-row b{display:block;font-size:12.5px;font-weight:500;color:var(--z200)}
.cfg-row small{display:block;margin-top:2px;font-size:11px;color:var(--z500)}
/* 让窄屏换行和新增标签行撑开内容卡片，由页签自身负责滚动。 */
.settings-pane>.cfg-card{flex:none}
#paneSendContent .cfg-ctrl{width:min(350px,100%)}
.send-options{display:flex;flex-wrap:wrap;gap:6px}
.send-option{display:flex;align-items:center;gap:5px;padding:5px 7px;border:1px solid var(--z700);border-radius:7px;background:var(--z900);color:var(--z300);font-size:12px;cursor:pointer}
.send-option:has(input:checked){border-color:var(--z400);background:var(--z800);color:var(--z50)}
.send-option input{accent-color:var(--sky);flex:none}
.send-history{display:flex;align-items:center;flex-wrap:wrap;gap:6px;color:var(--z300);font-size:12px}
.send-prompt-row>.form-group{width:100%}
.story-tag-settings{display:grid;gap:12px;padding:12px 16px}
#storyTagRows{display:grid;gap:10px}
#storyTagRows:empty{display:none}
.story-tag-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr)) auto;align-items:end;gap:10px}
.story-tag-row .icon-btn{width:34px;height:34px}
.story-tag-row .icon-btn:hover{color:var(--rose)}
.wardrobe-manager .modal-b{gap:14px}
.wm-tab-count{padding:1px 6px;border-radius:999px;font:600 10.5px var(--mono);background:var(--z800);color:var(--z400)}
.wm-tabs .on .wm-tab-count{background:rgba(52,211,153,.16);color:var(--emerald)}
.wm-pane{display:flex;flex-direction:column;gap:10px}
.wm-pane-head{padding:0 2px}
.wm-summary{font-size:11.5px}
.wardrobe-create{gap:8px}
.wardrobe-row{gap:10px}
.wardrobe-row .wardrobe-label{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1;overflow-wrap:anywhere}
.wardrobe-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0}
.wardrobe-title-row svg{color:var(--z400);flex:none}
.wardrobe-row.is-active{background:rgba(52,211,153,.04)}
.wardrobe-row.is-active .wardrobe-title-row svg{color:var(--emerald)}
.wb-active-badge{padding:1px 6px;border-radius:4px;font-size:10px;font-weight:600;background:rgba(52,211,153,.14);border:1px solid rgba(52,211,153,.32);color:var(--emerald)}
.wardrobe-member-tags{display:flex;flex-wrap:wrap;gap:4px}
.wb-member-pill{padding:1px 7px;border-radius:5px;font-size:11px;background:var(--z900);border:1px solid var(--line);color:var(--z300)}
.wardrobe-rename{width:100%;align-items:center}
.wardrobe-rename .inp{flex:1;min-width:0;padding:5px 9px}
.wardrobe-row.is-editing .wardrobe-title-row,.wardrobe-row.is-editing .wardrobe-member-tags,.wardrobe-row.is-editing .wardrobe-actions{display:none}
.wardrobe-actions{align-items:center;flex-wrap:wrap;flex:none}
.wardrobe-actions .btn:disabled{opacity:.45;cursor:default;pointer-events:none}
.wardrobe-actions button,.wardrobe-create button,.wardrobe-rename button{white-space:nowrap}
.wardrobe-create input,.wardrobe-rename input{min-width:0}
.modal.wardrobe-manager{width:min(680px,100%);max-height:88dvh}
.wardrobe-manager .modal-f{justify-content:space-between}
.wardrobe-group-editor{display:flex;flex-direction:column;gap:12px;padding:14px}
.wardrobe-group-editor-head{display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid var(--line)}
.wardrobe-group-editor-head b{font-size:13px;font-weight:600;color:var(--z100)}
.wardrobe-group-editor-actions{justify-content:flex-end}
.wm-empty{display:flex;flex-direction:column;align-items:center;gap:8px;padding:28px 16px;border-radius:10px;border:1px dashed var(--z700);background:#0e0e13;text-align:center}
.wm-empty-ic{display:grid;place-items:center;width:40px;height:40px;border-radius:10px;background:var(--z900);border:1px solid var(--line);color:var(--z400)}
.wm-empty b{font-size:13px;color:var(--z200)}
.wm-empty p{font-size:11.5px}
/* 确认框叠在管理窗口上时保留列表轮廓，方便定位刚才操作的位置。 */
#modalWardrobeDelete{background:rgba(0,0,0,.52);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}
.wardrobe-delete .modal-b{gap:6px;overflow-wrap:anywhere}
.wardrobe-delete .modal-f{justify-content:flex-end}
.wardrobe-delete-summary{font-size:14px;font-weight:600}
.wardrobe-delete-choice{display:inline-flex;align-items:center;gap:8px;min-block-size:44px;align-self:flex-start;cursor:pointer}
.wardrobe-delete-choice input{accent-color:var(--rose)}
.wardrobe-delete-details{color:var(--z300)}
#wardrobeList .wardrobe-row:only-child [data-ui="wardrobe-delete"]{display:none}
.wardrobe-group-members{display:flex;flex-wrap:wrap;gap:6px}
.wardrobe-group-member{display:inline-flex;align-items:center;min-width:0;gap:6px;padding:5px 8px;border:1px solid var(--z700);border-radius:7px;background:var(--z900);color:var(--z300);overflow-wrap:anywhere;cursor:pointer}
.wardrobe-group-member:has(input:checked){border-color:var(--emerald);color:var(--z50);background:rgba(52,211,153,.08)}
.wardrobe-group-member input{accent-color:var(--emerald);flex:none}
#btnBatchMove:disabled{opacity:.5;cursor:default}
.sw{position:relative;width:38px;height:21px;border-radius:999px;background:var(--z700);flex:none;transition:background .15s}
.sw::after{content:"";position:absolute;top:2.5px;left:2.5px;width:16px;height:16px;border-radius:50%;background:var(--z300);transition:transform .15s,background .15s}
.sw:is(.on,:checked){background:var(--z100)}
.sw:is(.on,:checked)::after{transform:translateX(17px);background:var(--z950)}
input.sw{appearance:none;cursor:pointer}
input.sw:focus-visible{outline:2px solid var(--sky);outline-offset:2px}
/* 预览覆盖整个视口，图片利用标题栏下方的剩余空间等比缩放。 */
.image-viewer{grid-template-rows:auto minmax(0,1fr);padding:0 min(16px,4vw) 12px;background:var(--z950);backdrop-filter:none;overflow:hidden}
.image-viewer-head{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:8px 0}
.image-viewer-head b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px}
.image-viewer-head .icon-btn{width:36px;height:36px;background:var(--z800)}
.image-viewer-head .icon-btn:hover{background:var(--z700)}
#lbImage{display:block;width:100%;height:100%;object-fit:contain}

@media (max-width:1400px){.matrix-grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr))}}
@media (max-width:1320px){.api-pool-dock{display:none}}
@media (max-width:960px){
  /* 窄屏给工作区和衣柜选择各留一行，避免操作入口落到面板的裁切区。 */
  .top{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"brand actions" "wardrobes wardrobes" "workspaces workspaces";gap:6px;height:auto;padding:8px 12px}
  .top-l,.wb-switcher{display:contents}
  .brand{grid-area:brand;gap:5px}
  .top-r{grid-area:actions;gap:4px}
  .top-r .btn,.top-r .icon-btn{min-height:36px}
  .top-r .optional-label{display:none}
  .wb-controls{grid-area:wardrobes}
  .wb-select{width:100%;min-width:0}
  .ws-tabs{grid-area:workspaces}
  .ws-tab{flex:1;justify-content:center;min-height:32px}
  .cols,.combine-list{grid-template-columns:minmax(0,1fr)}
  .side{display:none}
  /* 窄屏只展示分类区，将相同的页签和管理入口放在画廊上方，不复制控件。 */
  #wsGallery{grid-template-rows:auto minmax(0,1fr)}
  #wsGallery .side{display:block;min-width:0;border-right:0;border-bottom:1px solid var(--line)}
  #wsGallery .side-sec:not(.category-section),.panel.detail-open #wsGallery .side{display:none}
  .panel.detail-open #wsGallery{grid-template-rows:minmax(0,1fr)}
  #wsGallery .category-section{padding-top:6px;border-top:0;overflow:visible}
  .category-section .nav-list{flex-direction:row;overflow-x:auto;overscroll-behavior-inline:contain}
  .category-section .nav{flex:none;width:auto}
  #wsGallery .insp,.panel.detail-open #wsGallery .mid{display:none}
  .panel.detail-open #wsGallery .insp{display:flex}
  .insp-h .back{display:grid}
  /* 窄屏整页滚动，各区按内容占位，避免套装库被后面的网格覆盖。 */
  #wsMatrix{overflow-y:auto;grid-auto-rows:max-content;align-content:start}
  #wsMatrix .side{display:flex;max-height:180px;border-bottom:1px solid var(--line)}
  .matrix-mid{padding:14px 12px}
  .matrix-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .matrix-jump{display:inline-flex}
  .matrix-mid,#wsMatrix .insp-b{overflow:visible}
  .modal-f,.modal-f .action-row,.status-l{flex-wrap:wrap}
  .status{height:auto;min-height:28px}
  .status-r{display:none}
  .cfg-row{flex-wrap:wrap}
  .wardrobe-row .wardrobe-label{flex-basis:100%}
}
/* 窄屏将页签放到顶部，表单各行上下排列，横向滚动仅留给页签栏。 */
@media (max-width:760px){
  .settings-layout{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
  .settings-nav{flex-direction:row;overscroll-behavior-inline:contain;border-right:0;border-bottom:1px solid var(--line)}
  .s-tab{flex:none;width:auto;white-space:nowrap}
  .settings-pane{padding:12px}
  .role-grid{grid-template-columns:minmax(0,1fr)}
  .settings-pane .cfg-row{flex-direction:column;align-items:flex-start;gap:8px}
  .settings-pane .cfg-ctrl{width:100%}
}
@media (max-width:480px){
  .rating-picker{grid-template-columns:repeat(2,minmax(0,1fr))}
  .subbar-r,.gallery-management{gap:5px}
}
`;

  // 挂载骨架
  const previousHost = PD.getElementById('wardrobe-host');
  if (previousHost) {
    // 同步交接后再创建新宿主，旧计时器和菜单点击监听不会留给新实例。
    previousHost.dispatchEvent(new P.Event('wardrobe:dispose'));
    if (previousHost.isConnected) {
      previousHost.remove();
      PD.getElementById('wardrobe-menu-item')?.remove();
    }
  }
  const listeners = new AbortController();
  const listenerOptions = { signal: listeners.signal };
  const host = PD.createElement('div');
  host.id = 'wardrobe-host';
  const sh = host.attachShadow({ mode: 'open' });

  // 按服饰图片字段的顺序绑定链接框与预览，正背面在显示和提交时共用这一顺序。
  const ADD_IMAGE_INPUT_IDS = ['addFront', 'addBack'];

  sh.innerHTML = `
<style>${CSS}</style>

<!-- 悬浮球 -->
<div class="fab-wrap" id="fabWrap">
  <button type="button" class="fab-ball" id="fabBall" aria-label="衣柜快捷菜单" aria-expanded="false" aria-controls="fabMenu" title="按住可拖动位置">
    ${icon('hanger', 20)}<img class="fab-image" id="fabImage" alt="" draggable="false" hidden><span class="fab-dot" id="fabDot"></span>
  </button>
  <div class="fab-menu" id="fabMenu" hidden>
    <button class="fab-item" data-ui="fab-toggle-plugin" aria-pressed="true"><span class="fab-item-l">${icon('power', 14)}<span>插件功能</span></span><span class="fab-badge" id="fabPluginState">已开启</span></button>
    <button class="fab-item" data-ui="fab-open-wardrobe"><span class="fab-item-l">${icon('hanger', 14)}<span>打开衣柜面板</span></span></button>
    <p class="fab-error" id="fabPluginError" role="status" hidden>无法保存开关状态，本页仍已生效。</p>
  </div>
</div>

<div class="overlay" id="overlay" hidden>
  <dialog class="panel" id="panel" aria-label="衣柜管理">

    <!-- 1. 顶部全局导航栏 -->
    <header class="top">
      <div class="top-l">
        <div class="brand"><div class="logo">${icon('hanger', 15)}</div><h1>酒馆衣柜</h1></div>
        <div class="wb-switcher">
          <div class="wb-controls">
            <select class="inp wb-select" id="wbSelect" aria-label="当前衣柜"></select>
            <button class="btn sm" data-ui="open-wardrobe-mgr" title="管理单个衣柜与${WARDROBE_GROUP_LABEL}">${icon('folder', 13)}多衣柜管理</button>
          </div>
          <div class="ws-tabs" role="group" aria-label="工作区">
            <button class="ws-tab on" data-ui="switch-ws" data-ws="gallery" aria-pressed="true" aria-controls="wsGallery">${icon('grid', 13)}<span>单品画廊</span><em id="topGalleryCount"></em></button>
            <button class="ws-tab" id="matrixWorkspaceTab" data-ui="switch-ws" data-ws="matrix" aria-pressed="false" aria-controls="wsMatrix">${icon('layers', 13)}<span>全身搭配台</span><em id="topMatrixCount">0 槽</em></button>
          </div>
        </div>
      </div>

      <div class="api-pool-dock">
        <span class="pool-tag">选衣 API 候选池:</span>
        <span class="pool-tag">USER <b class="user" id="poolUserCount">0 件</b></span>
        <span class="pool-tag">Char <b class="char" id="poolCharCount">0 件</b></span>
      </div>

      <div class="top-r">
        <button class="btn sm" data-ui="open-io" aria-label="导入 / 导出">${icon('upload', 14)}<span class="optional-label">导入 / 导出</span></button>
        <button class="btn sm" data-ui="open-logs" aria-label="日志">${icon('terminal', 14)}<span class="optional-label">日志</span></button>
        <button class="btn sm" type="button" aria-label="主题" title="主题" disabled>${icon('palette', 13)}<span class="optional-label">主题</span></button>
        <button class="btn sm" type="button" data-ui="open-settings" aria-label="设置" title="设置">${icon('sliders', 13)}<span class="optional-label">设置</span></button>
        <button class="icon-btn" data-ui="close" aria-label="关闭面板" autofocus>${icon('x', 16)}</button>
      </div>
    </header>

    <!-- 单品画廊 -->
    <div class="cols" id="wsGallery">
      <aside class="side">
        <div class="side-sec">
          <div class="owner-switch">
            <button class="owner-btn" data-ui="owner-tab" data-owner="User" aria-pressed="false">${icon('user', 14)}<b>USER 玩家</b><em id="galleryUserCount"></em></button>
            <button class="owner-btn on" data-ui="owner-tab" data-owner="Char" aria-pressed="true">${icon('user', 14)}<b>Char 角色</b><em id="galleryCharCount"></em></button>
          </div>
        </div>

        <div class="side-sec">
          <div class="side-h"><span class="side-h-l"><i class="sec-dot"></i>快捷筛选</span></div>
          <div class="nav-list">
            ${GALLERY_SHORTCUTS.map(([value, label, countId, glyph, color]) =>
              navTpl(label, '', icon(glyph, color ? 13 : 14), { active: value === 'all', color, countId, action: 'gallery-quick', value })
            ).join('')}
          </div>
        </div>

        <div class="side-sec category-section">
          <div class="side-h">
            <div class="category-tabs" id="categoryTabs" role="tablist" aria-label="分类">
              ${CATEGORY_TABS.map(({ id, label }, index) => `<button type="button" id="categoryTab-${id}" role="tab" aria-controls="categoryPane-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? '0' : '-1'}">${label}</button>`).join('')}
            </div>
            <button type="button" class="icon-btn sm" id="openCategoryManager" data-ui="open-cat-mgr" aria-label="管理服饰分类" title="管理服饰分类">${icon('plus', 13)}</button>
          </div>
          <div class="nav-list" id="categoryPane-clothing" role="tabpanel" aria-labelledby="categoryTab-clothing">
            ${CATEGORIES.map(({ name, dot }, index) => navTpl(name, '', `<i class="cat-dot" style="background:${dot}"></i>`,
              { countId: `galleryCategory${index}`, action: 'gallery-category', value: name })).join('')}
          </div>
          <div id="categoryPane-parts" role="tabpanel" aria-labelledby="categoryTab-parts" tabindex="0" hidden>
            <ul class="nav-list category-parts" id="galleryParts"></ul>
          </div>
        </div>
      </aside>

      <main class="mid">
        <div class="toolbar">
          <div class="search">${icon('search', 14)}<input id="gallerySearch" class="inp" placeholder="搜索标题、描述、分类或 #标签" aria-label="搜索服饰" aria-keyshortcuts="Control+K Meta+K"><kbd>⌘K</kbd></div>
          <div class="toolbar-r">
            <div class="seg">
              <button class="on" data-ui="gallery-rating" aria-pressed="true">全部</button>
              ${RATINGS.map(r => `<button data-ui="gallery-rating" data-value="${ratingOption(r.key)}" aria-pressed="false"><i style="background:${r.dot}"></i>${r.label}</button>`).join('')}
            </div>
            ${actionBtn('open-combine-modal', '合并搭配', '', 'layers', 14)}
            <button class="btn" type="button" disabled>整套拆分</button>
            <button class="btn" type="button" disabled>${icon('zap', 14)}一键识图</button>
            ${actionBtn('open-add-modal', '添加新服饰', 'solid', 'plus', 14)}
          </div>
        </div>

        <div class="subbar">
          <div class="subbar-l">
            <b id="galleryOwnerLabel">Char 角色</b><span>·</span>
            <div class="subbar-tags" id="galleryTags">
              <button class="tag-pill on" data-ui="tag-filter" aria-pressed="true">全部标签</button>
            </div>
          </div>
          <div class="subbar-r">
            <div class="gallery-management">
              <button class="btn sm" type="button" disabled>管理标签</button>
              <button class="btn sm" type="button" id="btnToggleBatch" data-ui="toggle-batch-mode" aria-pressed="false" aria-controls="gwrapBar">${icon('checkSquare', 12)}批量管理</button>
            </div>
            <select id="gallerySort" class="inp" aria-label="画廊排序" style="width:auto;padding:3px 24px 3px 8px;font-size:11px"><option value="default">默认排序</option><option value="equipped">已装备优先</option><option value="recent">最近使用优先</option><option value="title">按标题名称</option></select>
            <div class="seg" role="group" aria-label="画廊视图">
              ${[['grid', '网格'], ['list', '列表']].map(([mode, label], index) =>
                `<button type="button"${index ? '' : ' class="on"'} data-ui="view-mode" data-mode="${mode}" title="${label}模式" aria-label="${label}模式" aria-pressed="${!index}" aria-controls="grid">${icon(mode, 13)}</button>`
              ).join('')}
            </div>
          </div>
        </div>

        <div class="gwrap" id="gwrap">
          <div class="gwrap-bar" id="gwrapBar" hidden>
            <div class="gwrap-bar-l">
              <span class="batch-stat">已勾选 <b id="batchCount">0</b> 件</span>
              ${actionBtn('batch-select-all', '全选本页', 'sm', 'checkSquare', 12)}
              ${actionBtn('batch-clear', '清空勾选', 'sm ghost')}
            </div>
            <div class="gwrap-bar-r" role="group" aria-label="批量修改">
              <button type="button" class="btn sm batch-toggle" data-ui="batch-owner-user" aria-pressed="false" disabled>${icon('check', 12)}归属 USER</button>
              <button type="button" class="btn sm batch-toggle" data-ui="batch-owner-char" aria-pressed="false" disabled>${icon('check', 12)}归属 Char</button>
              <button type="button" class="btn sm batch-toggle" data-ui="batch-fav" aria-pressed="false" disabled>${icon('star', 12)}收藏</button>
              <form class="batch-category-form" id="batchCategoryForm">
                <select class="inp" id="batchCategory" aria-label="批量设置服饰分类" required disabled>
                  <option value="" disabled selected>服饰分类</option>
                  ${clothingCategoryOptionsTpl()}
                </select>
                <button type="submit" class="btn sm" id="batchCategoryApply" aria-label="应用所选服饰分类" disabled>应用</button>
              </form>
              <button class="btn sm" id="btnBatchMove" data-ui="open-batch-move" disabled>${icon('folder', 12)}批量移至衣柜</button>
              ${actionBtn('open-batch-delete', '批量删除', 'sm danger', 'trash', 12)}
              ${actionBtn('toggle-batch-mode', '退出批量', 'sm ghost')}
            </div>
          </div>
          <div class="grid" id="grid">
            <!-- 新建入口固定在首位，筛选和重排只替换后续节点。 -->
            <button type="button" class="card-add" data-ui="open-add-modal" title="添加服饰，也可以 Ctrl+V 粘贴图片或图片链接">
              <div class="card-add-body"><div class="card-add-ic">${icon('plus', 22, 2)}</div><div class="card-add-title">添加新服饰</div></div>
            </button>
            <div id="galleryEmpty" hidden><p class="gallery-empty" id="galleryEmptyMessage" role="status"></p><button type="button" class="btn sm" id="galleryClearFilters" data-ui="gallery-clear">清除筛选</button></div>
          </div>
        </div>
      </main>

      <!-- 4. 右栏：属性面板 -->
      <aside class="insp" id="galleryInspector" hidden>
        <div class="insp-pane" id="inspEmpty" aria-live="polite"><p class="gallery-empty">请选择一件服饰。</p></div>
        <div class="insp-h">
          <div class="insp-h-l">
            <button class="icon-btn back" data-ui="close-detail" aria-label="返回单品画廊">${icon('back', 16)}</button>
            <span class="dim" style="font-size:12px;font-weight:600">服饰属性面板</span>
            <span class="badge" id="inspId"></span>
          </div>
          <div class="insp-h-r"><span id="inspUnsaved" class="dim" role="status">已保存</span><button type="button" id="inspFavorite" class="icon-btn sm fav-top-btn" data-ui="insp-favorite" aria-label="收藏当前服饰" aria-pressed="false">${icon('star', 15)}</button></div>
        </div>

        <div class="insp-b">
          <div class="insp-tabs" role="tablist">
            ${tabsTpl(INSPECTOR_TABS, 'insp-tab', 'insp-tab')}
          </div>

          <!-- Tab 1：1. 基础属性 -->
          <div class="insp-pane" id="inspPaneBasic">
            ${dualMediaTpl()}
            ${fieldTpl('服饰标题', '<input class="inp" id="inspTitle" required>', '必填', 'inspTitle')}
            ${ownerCatSelectTpl('inspOwner', 'inspCat')}
            ${wearSlotFieldTpl('inspWearSlot', '部位分类')}
            ${fieldTpl('尺度分级', `${ratingPickerTpl('inspRatingPicker')}<span class="dim" id="inspUnknownRating"></span>`)}
            ${tagEditorTpl('特征标签', 'tagInput')}
            ${fieldTpl('服饰细节描述', '<textarea class="inp" id="inspDesc" rows="3"></textarea>', '', 'inspDesc')}
          </div>

          <!-- Tab 2：2. AI 视觉工坊 -->
          <div class="insp-pane" id="inspPaneAI" hidden>
            ${visionWorkshopTpl('insp')}
          </div>

          <!-- Tab 3：3. 世界书绑定 -->
          <div class="insp-pane" id="inspPaneWorld" hidden>
            <div class="cfg-card">
              ${cfgRowTpl(
                '启用世界书专属绑定',
                '默认关闭（不生效）；开启后该服饰仅在下方指定的世界书中才会进入选衣池生效',
                '<button class="sw" type="button" id="inspWbSw" data-ui="toggle-wb-enable" role="switch" aria-checked="false" aria-label="启用世界书专属绑定"></button>'
              )}
            </div>

            <div class="cfg-card" style="padding:14px;display:flex;flex-direction:column;gap:14px">
              <div class="form-group" id="wbSelectField" style="opacity:.55">
                <div class="row">
                  <label class="lbl">${icon('book', 13)} 绑定专属世界书</label>
                  <span class="dim" style="font-size:11px" id="wbStateHint">当前默认关闭 · 不生效</span>
                </div>
                <select class="inp" id="inspWorldbook" disabled>
                  <option value="" selected>未绑定世界书（默认关闭）</option>
                  <option value="现代都市日常设定集">现代都市日常设定集</option>
                  <option value="特勤局世界书 v2">特勤局世界书 v2</option>
                  <option value="奇幻西幻大陆志">奇幻西幻大陆志</option>
                </select>
                <small class="dim" style="font-size:11px">说明：开启上方开关并选择世界书后，只有当前对话启用了该世界书，这件衣服才会生效。</small>
              </div>

              ${tagEditorTpl('绑定专属人物', 'charInput', '输入人物名称后回车')}
            </div>
          </div>
        </div>

        <div class="insp-f">
          <button type="button" class="btn danger" id="inspDelete" data-ui="open-item-delete">${icon('trash', 14)}删除</button>
          <div class="insp-f-r" id="inspItemActions">${actionBtn('insp-restore', '还原')}${actionBtn('insp-save', '保存修改', 'solid', 'save', 14)}</div>
          <button class="btn solid" id="inspEditOutfit" data-ui="matrix-open-outfit" hidden>${icon('layers', 14)}编辑搭配</button>
        </div>
      </aside>
    </div>

    <!-- 全身搭配台 -->
    <div class="cols" id="wsMatrix" hidden>
      <aside class="side">
        <div class="side-sec" style="flex:1;overflow-y:auto">
          <div class="side-h" style="margin-bottom:8px">
            <span class="side-h-l"><i class="sec-dot"></i>套装库</span>
            <button class="btn sm solid" id="matrixNewDraft" data-ui="matrix-new-draft">${icon('plus', 12)}新建槽位</button>
          </div>
          <div class="nav-list" id="matrixOutfitList"></div>
        </div>
      </aside>

      <main class="matrix-mid">
        <div class="matrix-head">
          <h2 id="matrixHeadTitle" tabindex="-1">全身 8 槽位穿戴矩阵</h2>
          <div class="action-row">
            <button class="btn sm" id="matrixDefaultSlots" data-ui="matrix-reset-defaults" disabled>默认槽位</button>
            <button class="btn sm" id="matrixAddSlot" data-ui="matrix-name-slot">${icon('plus', 12)}添加槽位</button>
            ${actionBtn('matrix-clear-all', '清空槽位', 'sm')}
            ${actionBtn('matrix-jump-preview', '预览', 'sm matrix-jump')}
          </div>
        </div>
        <div class="matrix-grid" id="matrixGrid"></div>
      </main>

      <aside class="insp">
        <div class="insp-h"><h2 class="lbl" id="matrixPreviewTitle" tabindex="-1">套装效果预览</h2><span class="badge" id="matrixActiveBadge">0 / 8 槽位</span></div>
        <div class="insp-b">
          <div class="insp-tabs" role="group" aria-label="套装效果预览页签">
            ${tabsTpl(MATRIX_TABS, 'insp-tab', 'matrix-tab', true)}
          </div>
          <div class="insp-pane" id="matrixPaneBasic">
            ${fieldTpl('套装名称', '<input class="inp" id="matrixTitle" placeholder="未命名套装" required>', '', 'matrixTitle')}
            ${ownerCatSelectTpl('matrixOwner', 'matrixCategory')}
            ${fieldTpl('尺度分级', ratingPickerTpl('matrixRatingPicker'))}
            <div class="two-col">
              ${fieldTpl('正面图片链接', '<input class="inp" id="matrixFront" inputmode="url">', '', 'matrixFront')}
              ${fieldTpl('背面图片链接', '<input class="inp" id="matrixBack" inputmode="url">', '', 'matrixBack')}
            </div>
            <div class="form-group">
              <div class="row"><label class="lbl" for="matrixSynthPrompt">套装描述</label><button class="link" data-ui="copy-field" data-field="matrixSynthPrompt">${icon('copy', 11)}复制</button></div>
              <textarea class="inp" id="matrixSynthPrompt" rows="5"></textarea>
            </div>
            ${fieldTpl('已穿服饰', '<div class="cfg-card" id="matrixActiveList"></div>')}
          </div>
          <div class="insp-pane" id="matrixPaneAI" hidden>
            ${visionWorkshopTpl('matrix')}
          </div>
        </div>
        <div class="insp-f">
          <button class="btn danger" id="matrixDeleteCard" data-ui="matrix-delete-outfit" disabled>${icon('trash', 14)}删除</button>
          <button class="btn solid" id="matrixSaveGallery" data-ui="matrix-save" disabled>${icon('save', 14)}保存/修改</button>
        </div>
      </aside>
    </div>

    <!-- 5. 底部状态栏 -->
    <footer class="status">
      <div class="status-l">
        <span id="statusWardrobe"></span>
        <span style="color:var(--emerald)" id="statusPoolText"></span>
      </div>
      <div class="status-r"><span>悬浮球支持左键拖拽位置</span><span>按 Esc 关闭弹窗或面板</span></div>
    </footer>
    <p class="panel-notice" id="panelOpenNotice" role="status"></p>

    <!-- 弹窗 -->
    ${modalTpl(
      'modalMatrixNewDraft',
      '新建槽位',
      '<p class="lbl" id="matrixNewDraftPrompt">新搭配会从八个空槽位开始，当前未保存的改动会丢失。</p>',
      `<span></span>${confirmActionsTpl('确认新建', 'solid', 'plus', 'matrix-confirm-new-draft')}`,
      'sm'
    )}

    ${modalTpl(
      'modalMatrixResetDefaults',
      '恢复默认槽位',
      '<p class="lbl" id="matrixResetDefaultsPrompt">会删除额外槽位及其中的穿戴记录，并恢复八个默认槽位的名称和顺序。</p>',
      `<span></span>${confirmActionsTpl('确认恢复', 'danger-solid', '', 'matrix-confirm-defaults')}`,
      'sm'
    )}

    ${modalTpl(
      'modalMatrixSlotName',
      '添加槽位',
      `<form id="matrixSlotNameForm" novalidate>
        ${fieldTpl('槽位名称', '<input class="inp" id="matrixSlotName" required autofocus>', '', 'matrixSlotName')}
      </form>`,
      `<button class="btn danger" id="matrixRemoveSlot" data-ui="matrix-remove-slot" hidden>${icon('trash', 13)}删除槽位</button>
       <div class="action-row">${dismissBtn('取消')}<button class="btn solid" id="matrixConfirmSlotName" type="submit" form="matrixSlotNameForm">添加槽位</button></div>`,
      'sm'
    )}

    ${modalTpl(
      'modalMatrixSave',
      '保存套装卡片',
      `<form class="add-form-col" id="matrixSaveForm" novalidate>
        <p class="lbl" id="matrixSaveTitle"></p>
        ${fieldTpl('存放衣柜', '<select class="inp" id="matrixSaveWardrobe"></select>', '', 'matrixSaveWardrobe')}
      </form>`,
      `<div class="action-row">
        ${dismissBtn('取消')}
        <button class="btn solid" id="matrixUpdateCard" type="submit" form="matrixSaveForm" value="update" hidden>更新当前卡片</button>
        <button class="btn solid" id="matrixNewCard" type="submit" form="matrixSaveForm" value="new">保存为新卡片</button>
      </div>`,
      'sm'
    )}

    ${modalTpl(
      'modalSlotPicker',
      '<span id="slotPickerTitle">从衣柜选择服饰</span>',
      `<div class="picker-bar">
        <div class="search" style="max-width:240px">${icon('search', 14)}<input class="inp" id="pickerSearch" placeholder="搜索衣柜中的衣服..."></div>
        <select class="inp picker-wardrobe" id="pickerWardrobe" aria-label="筛选衣柜"></select>
        <div class="seg" id="pickerOwnerSeg">
          <button class="on" data-ui="picker-owner" data-owner="ALL">全部归属</button>
          <button data-ui="picker-owner" data-owner="user">USER 玩家</button>
          <button data-ui="picker-owner" data-owner="char">Char 角色</button>
        </div>
      </div>
      <div class="picker-cats" id="pickerCatBar">
        <button class="tag-pill on" data-ui="picker-cat" data-cat="ALL">全部分类</button>
        ${CATEGORIES.map(c => `<button class="tag-pill" data-ui="picker-cat" data-cat="${c.name}"><i style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${c.dot};margin-right:4px"></i>${c.name}</button>`).join('')}
      </div>
      <div class="picker-grid" id="slotPickerGrid"></div>`,
      `<div class="action-row">
        ${actionBtn('slot-unequip-current', '卸下当前槽位服饰', 'danger sm', 'trash')}
        ${actionBtn('slot-to-add-new', '衣柜里没有？新建服饰', 'ghost sm', 'plus')}
      </div>
      ${dismissBtn('关闭')}`,
      'lg'
    )}

    ${modalTpl(
      'modalCatMgr',
      '服饰分类管理',
      `<div class="cat-mgr-toolbar">
        <label><input type="checkbox" id="categorySelectAll">全选</label>
        <button type="button" class="btn sm danger" id="categoryDeleteSelected" disabled>${icon('trash', 13)}<span>删除所选</span></button>
      </div>
      <ul class="cat-mgr-list" id="categoryManagerList"></ul>
      <p class="cat-mgr-empty" id="categoryManagerEmpty" role="status" hidden>暂无分类</p>
      <template id="categoryManagerRow">
        <li class="cat-mgr-row">
          <input class="cat-mgr-color" type="color">
          <input class="cat-mgr-check" type="checkbox">
          <input class="inp cat-mgr-name" type="text">
          <span class="cat-mgr-count"></span>
          <button class="icon-btn sm" type="button" data-category-delete title="删除">${icon('trash', 14)}</button>
        </li>
      </template>`,
      `<form class="cat-mgr-add" id="categoryAddForm" aria-label="新增分类">
        <input class="inp" id="categoryAddName" aria-label="新分类名称" placeholder="新分类名称" required>
        <button type="submit" class="btn solid">${icon('plus', 13)}新增</button>
      </form>`,
      'category-modal'
    )}

    ${modalTpl(
      'modalWardrobeMgr',
      '多衣柜管理',
      `<div class="seg wm-tabs" role="group" aria-label="衣柜管理分类">
         <button type="button" class="on" data-ui="wardrobe-mgr-tab" data-wm-tab="wardrobes" aria-pressed="true" aria-controls="wardrobePaneList">${icon('folder', 13)}<span>单个衣柜</span><em class="wm-tab-count" id="wardrobeTabCount">0</em></button>
         <button type="button" data-ui="wardrobe-mgr-tab" data-wm-tab="groups" aria-pressed="false" aria-controls="wardrobePaneGroups">${icon('layers', 13)}<span>${WARDROBE_GROUP_LABEL}</span><em class="wm-tab-count" id="wardrobeGroupTabCount">0</em></button>
       </div>
       <section class="wm-pane" id="wardrobePaneList" aria-labelledby="wardrobeListTitle">
         <h3 class="sr-only" id="wardrobeListTitle">单个衣柜</h3>
         <form class="action-row wardrobe-create" id="wardrobeCreateForm" novalidate>
           <input class="inp" id="wardrobeCreateName" aria-label="新衣柜名称" placeholder="输入新衣柜名称…">
           <button class="btn solid" type="submit">${icon('plus', 13)}添加衣柜</button>
         </form>
         <div class="cfg-card" id="wardrobeList"></div>
       </section>
       <section class="wm-pane" id="wardrobePaneGroups" aria-labelledby="wardrobeGroupsTitle" hidden>
         <div class="row wm-pane-head">
           <h3 class="lbl" id="wardrobeGroupsTitle">${WARDROBE_GROUP_LABEL}</h3>
           ${actionBtn('wardrobe-group-new', '新建组合', 'sm solid', 'plus')}
         </div>
         <form class="cfg-card wardrobe-group-editor" id="wardrobeGroupForm" novalidate hidden>
           <div class="wardrobe-group-editor-head">
             <b id="wardrobeGroupEditorTitle">新建组合</b>
             <button type="button" class="icon-btn sm" data-ui="wardrobe-group-cancel" aria-label="取消编辑">${icon('x', 14)}</button>
           </div>
           ${fieldTpl('组合名称', '<input class="inp" id="wardrobeGroupName" placeholder="例如：日常常穿合集">', '', 'wardrobeGroupName')}
           <div class="form-group">
             <div class="row">
               <span class="lbl" id="wardrobeGroupMembersTitle">包含的衣柜</span>
               <span class="dim" id="wardrobeGroupMemberCount" style="font-size:11px"></span>
             </div>
             <div class="wardrobe-group-members" id="wardrobeGroupMembers" role="group" aria-labelledby="wardrobeGroupMembersTitle"></div>
           </div>
           <div class="action-row wardrobe-group-editor-actions">
             <button class="btn sm" type="button" data-ui="wardrobe-group-cancel">取消</button>
             <button class="btn sm solid" type="submit">保存组合</button>
           </div>
         </form>
         <div class="cfg-card" id="wardrobeGroupList" hidden></div>
         <div class="wm-empty" id="wardrobeGroupEmpty" hidden>
           <div class="wm-empty-ic">${icon('layers', 20)}</div>
           <b id="wardrobeGroupEmptyTitle">暂无组合衣柜</b>
           <p id="wardrobeGroupEmptyHint" class="dim"></p>
           <button type="button" class="btn sm solid" id="wardrobeGroupEmptyAction"></button>
         </div>
       </section>`,
      `<span class="dim wm-summary" id="wardrobeMgrSummary"></span>${dismissBtn('关闭', 'solid')}`,
      'wardrobe-manager'
    )}

    ${modalTpl(
      'modalWardrobeDelete',
      '删除衣柜',
      `<p class="wardrobe-delete-summary" id="wardrobeDeletePrompt"></p>
       <label class="wardrobe-delete-choice" hidden><input type="checkbox" id="wardrobeDeleteClothes">同时删除衣服</label>
       <p class="wardrobe-delete-details" id="wardrobeDeleteDetails" aria-live="polite" hidden></p>`,
      confirmActionsTpl('确认删除', 'danger-solid', 'trash', 'wardrobe-delete-confirm'),
      'sm wardrobe-delete'
    )}

    ${modalTpl(
      'modalCombine',
      '合并搭配 // 组合多件单品为套装',
      `<div class="two-col">
        ${fieldTpl('套装搭配名称', '<input class="inp" value="秋日都市通勤大衣套装">')}
        ${fieldTpl('归属对象与分类', '<select class="inp"><option>Char 角色 · 正装礼服</option><option>USER 玩家 · 日常便装</option></select>')}
      </div>
      <div class="form-group"><div class="row"><label class="lbl">勾选要合并搭配的单品（点击选择）</label><span class="dim" id="combineCount" style="font-size:11px"></span></div>
         <div class="combine-list" id="combineList"></div>
      </div>
      <div class="form-group"><div class="row"><label class="lbl">合并后的整体穿戴描述</label><button class="link">${icon('zap', 11)} AI 润色整合描述</button></div><textarea class="inp" rows="3">外穿炭黑廓形双排扣西装大衣，内搭极简白宽松亚麻衬衫，脚踏哑光黑方头切尔西踝靴，整体层次利落修长。</textarea></div>`,
      `<div class="action-row">${dismissBtn(`合并并${USER_AFFILIATION}`, 'sky sm')}${dismissBtn(`合并并${CHAR_AFFILIATION}`, 'emerald sm')}</div>
      ${confirmActionsTpl('保存为新搭配', 'solid', 'save')}`
    )}

    ${modalTpl(
      'modalBatchMove',
      '批量移至衣柜',
      `<form id="batchMoveForm" novalidate>${fieldTpl('目标衣柜', '<select class="inp" id="batchWardrobe"></select>', '', 'batchWardrobe')}</form>`,
      `<div class="action-row">${dismissBtn('取消')}<button class="btn solid" type="submit" form="batchMoveForm">移动服饰</button></div>`,
      'sm'
    )}

    ${modalTpl(
      'modalAddOutfit',
      '添加新服饰',
      `<form class="add-outfit-layout" id="addOutfitForm" aria-labelledby="modalAddOutfit-title" novalidate>
        <div class="add-form-col">
          ${fieldTpl('服饰标题', '<input id="addTitle" class="inp" required autofocus>', '必填', 'addTitle')}
          ${fieldTpl('存入衣柜', '<select id="addWardrobe" class="inp"></select>', '', 'addWardrobe')}
          ${ownerCatSelectTpl('addOwner', 'addCategory')}
          ${wearSlotFieldTpl('addWearSlot', '穿戴部位')}
          ${fieldTpl('尺度分级', ratingPickerTpl('addRatingPicker'))}
          ${tagEditorTpl('特征标签', 'addTags')}
          ${fieldTpl('服饰细节描述', '<textarea id="addDesc" class="inp" rows="3"></textarea>', '', 'addDesc')}
        </div>
        <div class="hero-media add-outfit-previews">
          ${ITEM_IMAGE_FIELDS.map(([, view], index) => addOutfitMediaTpl(ADD_IMAGE_INPUT_IDS[index], view)).join('')}
          <p class="inspector-drop-hint" id="addImageDropHint">拖入图片，或点击视图后按 Ctrl+V 粘贴。</p>
        </div>
      </form>`,
      `<div class="action-row">${dismissBtn('取消')}
          <!-- 暂留视觉工坊入口，生成流程接入前使用禁用按钮。 -->
          <button class="btn" id="addOutfitGenerate" type="button" disabled>${icon('zap', 13)}一键生成</button>
          <button class="btn solid" type="submit" form="addOutfitForm">添加至衣柜</button>
        </div>
        <div class="action-row">
          <button class="btn sky sm" type="submit" form="addOutfitForm" value="user">添加并${USER_AFFILIATION}</button>
          <button class="btn emerald sm" type="submit" form="addOutfitForm" value="char">添加并${CHAR_AFFILIATION}</button>
        </div>`,
      'add-outfit-modal'
    )}

    ${modalTpl(
      'modalPickAddWardrobe',
      '选择衣柜',
      `<form id="pickAddWardrobeForm" aria-labelledby="modalPickAddWardrobe-title" novalidate>${fieldTpl('存入衣柜', '<select id="pickAddWardrobe" class="inp" autofocus></select>', '', 'pickAddWardrobe')}</form>`,
      `<div class="action-row">${dismissBtn('取消')}<button class="btn solid" type="submit" form="pickAddWardrobeForm">继续</button></div>`,
      'sm'
    )}

    ${modalTpl(
      'modalLogs',
      '额外选衣 API 与上下文注入日志',
      `<div class="row"><div class="seg"><button class="on" data-ui="seg">全部记录 (3)</button><button data-ui="seg">候选发送</button><button data-ui="seg">AI 选衣结果</button><button data-ui="seg">主 API 注入</button></div><button class="btn sm danger">${icon('trash', 12)}清空日志</button></div>
       <div class="log-list">
         ${logRowTpl('inj', '主 API 注入', '2026-11-15 14:02:13', '注入深度: 1 · 角色: system',
           '已将额外 API 选定的 <b>USER 服饰 (#WD-003)</b> 与 <b>Char 服饰 (#WD-001)</b> 组装并注入主回复 API 上下文。')}
         ${logRowTpl('pick', 'AI 选衣结果', '2026-11-15 14:02:12', '耗时: 1.1s',
           '额外 API 返回选衣决策：为 USER 选定「<b>极简白宽松亚麻衬衫</b>」，为 Char 选定「<b>炭黑廓形双排扣西装大衣</b>」。')}
         ${logRowTpl('req', '候选发送', '2026-11-15 14:02:11', '候选数: USER 2件 / Char 3件',
           '已向额外选衣 API 发送已装备的候选衣服列表及最近 3 条聊天上下文。')}
       </div>`,
      `<span class="dim" style="font-size:11px">仅保留最近 50 条选衣与注入通信记录</span>${dismissBtn('关闭')}`,
      'lg'
    )}

    ${modalTpl(
      'modalSettings',
      '衣柜全局设置中心',
      settingsBody,
      `<button type="button" class="btn ghost sm" disabled>恢复默认示例预设</button>${confirmActionsTpl('保存设置', 'solid', 'save', 'save-settings')}`,
      'settings-modal'
    )}

    ${modalTpl(
      'modalIO',
      '导入 / 导出衣柜数据包',
      `<div class="io-home" data-io-page="home">
        <div class="seg io-tabs" role="group" aria-label="数据操作模式">
          <button type="button" class="on" data-ui="io-tab" data-io-tab="export" aria-pressed="true" aria-controls="ioPaneExport">${icon('download', 13)}<span>导出数据包</span></button>
          <button type="button" data-ui="io-tab" data-io-tab="import" aria-pressed="false" aria-controls="ioPaneImport">${icon('upload', 13)}<span>导入数据包</span></button>
        </div>
        <section class="io-pane" id="ioPaneExport" aria-label="导出设置">
          <div class="io-filters" id="backupExportFilters">
            ${exportFilterTpl('backupWardrobeFilter', '衣柜范围', true)}
            ${exportFilterTpl('backupCategoryFilter', '服饰分类')}
            ${exportFilterTpl('backupPartFilter', '部位分类')}
          </div>
          <div class="cfg-card io-export-bar">
            <label class="cfg-row io-compression" for="backupCompressImages">
              <div><b>压缩图片</b><small>缩小图片体积以便分享与备份</small></div>
              <input class="sw" type="checkbox" role="switch" id="backupCompressImages">
            </label>
            <div class="test-bar">
              <span class="io-count" id="backupItemCount" role="status"></span>
              <div class="io-acts">
                ${actionBtn('export-wardrobe-json', '导出 JSON', 'sm', 'download')}
                ${actionBtn('export-wardrobe-zip', '导出 ZIP', 'sm solid', 'archive')}
              </div>
            </div>
          </div>
        </section>
        <section class="io-pane" id="ioPaneImport" aria-label="导入数据包" hidden>
          <div class="io-dropzone" id="ioDropzone">
            <div class="io-drop-ic">${icon('upload', 22)}</div>
            <b class="io-drop-title">拖入备份文件到此处</b>
            <p class="io-drop-hint">支持酒馆衣柜 JSON 或 ZIP 数据包</p>
            <div class="io-acts">
              ${actionBtn('choose-wardrobe-json', '选择 JSON 文件', 'solid', 'upload')}
              ${actionBtn('choose-wardrobe-zip', '选择 ZIP 数据包', '', 'archive')}
            </div>
          </div>
        </section>
        <input type="file" id="wardrobeJsonFile" accept=".json,application/json" hidden>
        <input type="file" id="wardrobeZipFile" accept=".zip,application/zip" hidden>
      </div>
      <section class="io-prompt-page" data-io-page="duplicates" hidden>
        <div class="cfg-card io-prompt-card">
          <div class="io-prompt-head">
            <span class="io-prompt-ic warn">${icon('alert', 18, 2.2)}</span>
            <div>
              <h4 id="importDuplicateTitle">发现重复服饰</h4>
              <p id="importDuplicateMessage" class="io-summary"></p>
            </div>
          </div>
          <div class="test-bar io-prompt-foot">
            <button type="button" class="btn sm ghost" data-ui="io-home">取消</button>
            <div class="io-acts">
              <button type="button" class="btn sm" data-ui="apply-wardrobe-import" data-duplicate-choice="copy">保留两份</button>
              <button type="button" class="btn sm" data-ui="apply-wardrobe-import" data-duplicate-choice="overwrite">覆盖本地</button>
              <button type="button" class="btn sm solid" data-ui="apply-wardrobe-import" data-duplicate-choice="skip">跳过重复</button>
            </div>
          </div>
        </div>
      </section>
      <section class="io-prompt-page" data-io-page="missing" hidden>
        <div class="cfg-card io-prompt-card">
          <div class="io-prompt-head">
            <span class="io-prompt-ic warn">${icon('alert', 18, 2.2)}</span>
            <div>
              <h4 id="missingImageTitle">部分图片无法读取</h4>
              <p class="io-summary">以下单品的缺失图片将保留为空，文本字段仍正常导出。</p>
            </div>
          </div>
          <ul class="io-missing-list" id="missingImageSummary"></ul>
          <div class="test-bar io-prompt-foot">
            ${actionBtn('io-home', '返回调整', 'sm')}
            ${actionBtn('export-with-missing-images', '继续导出（缺失图片留空）', 'sm solid')}
          </div>
        </div>
      </section>`,
      '',
      'io-modal'
    )}

    ${modalTpl(
      'modalApiPresetDelete',
      '删除 API 预设',
      '<p class="io-summary" id="settingsPresetDeletePrompt"></p>',
      `<span></span><div class="action-row">
        <button type="button" class="btn" data-ui="close-modals" autofocus>取消</button>
        <button type="button" class="btn danger-solid" id="settingsPresetDeleteConfirm">确认删除</button>
      </div>`,
      'sm'
    )}

    ${modalTpl(
      'modalInspectorLeave',
      '服饰有未保存的修改',
      '<p>保存当前修改后继续，或放弃这次修改。</p>',
      `<div class="action-row">
        ${actionBtn('insp-discard-leave', '放弃修改', 'danger')}
        <button type="button" class="btn" id="keepInspectorEditing" data-ui="close-modals" autofocus>取消</button>
        ${actionBtn('insp-save-leave', '保存并继续', 'solid')}
      </div>`,
      'sm'
    )}

    <dialog class="backdrop image-viewer" id="modalLightbox" aria-labelledby="lbTitle">
      <header class="image-viewer-head">
        <b id="lbTitle"></b>
        <button type="button" class="icon-btn" data-ui="close-modals" aria-label="关闭预览">${icon('x', 16)}</button>
      </header>
      <img id="lbImage" alt="">
    </dialog>

    ${modalTpl(
      'modalConfirm',
      '确认删除',
      '<p id="deletePrompt" style="font-size:12.5px;color:var(--z300)"></p>',
      `<span></span>${confirmActionsTpl('确认删除', 'danger-solid', '', 'delete-items')}`,
      'sm'
    )}

  </dialog>
</div>`;

  PD.body.appendChild(host);

  // 悬浮球
  /** 按 ID 获取当前实例 Shadow DOM 中的控件。 */
  const $ = id => sh.getElementById(id);
  const fabWrap = $('fabWrap'), fabBall = $('fabBall'), fabMenu = $('fabMenu');
  let pluginEnabled = readPluginEnabled(), dragState = null;
  let fabDragged = false;

  /** 按可见状态更新悬浮菜单和展开状态，供指针、键盘及关闭面板时恢复焦点使用。 */
  const setFabMenu = visible => {
    fabMenu.hidden = !visible;
    fabBall.setAttribute('aria-expanded', String(visible));
  };

  /** 处理主按钮按下的指针事件，记录起点并捕获指针。 */
  fabBall.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    fabDragged = false;
    const r = fabWrap.getBoundingClientRect();
    dragState = { sx: e.clientX, sy: e.clientY, l: r.left, t: r.top, moved: false };
    fabBall.setPointerCapture(e.pointerId);
  }, listenerOptions);
  /**
   * 根据移动事件计算边界内的位置，保留 5 像素的拖拽阈值。用独立样式变量记录坐标，供置顶预览临时覆盖。
   * @param {PointerEvent} e 当前拖动事件。
   * @returns {void}
   */
  fabBall.addEventListener('pointermove', e => {
    if (!dragState) return;
    const dx = e.clientX - dragState.sx, dy = e.clientY - dragState.sy;
    if (Math.hypot(dx, dy) > 5) dragState.moved = true;
    if (!dragState.moved) return;
    const nl = Math.min(P.innerWidth - 52, Math.max(8, dragState.l + dx));
    const nt = Math.min(P.innerHeight - 52, Math.max(8, dragState.t + dy));
    fabWrap.style.setProperty('--fab-left', `${nl}px`);
    fabWrap.style.setProperty('--fab-top', `${nt}px`);
    fabWrap.style.bottom = 'auto';
    fabWrap.classList.toggle('right-side', nl > P.innerWidth / 2);
  }, listenerOptions);
  /** 捕获结束时记录是否拖动，下一次 click 据此忽略拖动产生的点击。 */
  fabBall.addEventListener('lostpointercapture', () => {
    fabDragged = Boolean(dragState?.moved);
    dragState = null;
  }, listenerOptions);

  /** 原生 click 同时覆盖指针、键盘和辅助技术，拖拽结束时保持菜单不变。 */
  fabBall.addEventListener('click', e => {
    if (e.detail === 0 || !fabDragged) setFabMenu(fabMenu.hidden);
  }, listenerOptions);

  // 面板与搭配台
  const overlay = $('overlay'), panel = $('panel'), gwrap = $('gwrap'), gwrapBar = $('gwrapBar'), grid = $('grid');
  const narrowLayout = P.matchMedia('(max-width: 960px)');
  const closePanelButton = panel.querySelector('[data-ui="close"]');
  const panelOpenNotice = $('panelOpenNotice');
  const backButton = panel.querySelector('[data-ui="close-detail"]');
  const addOutfitForm = $('addOutfitForm');
  const wardrobeSelect = $('wbSelect');
  const wardrobeDialog = $('modalWardrobeMgr');
  const wardrobeList = $('wardrobeList');
  const wardrobeDeleteDialog = $('modalWardrobeDelete');
  wardrobeDeleteDialog.setAttribute('role', 'alertdialog');
  wardrobeDeleteDialog.setAttribute('aria-describedby', 'wardrobeDeletePrompt wardrobeDeleteDetails');
  const createName = $('wardrobeCreateName');
  const wardrobeGroupList = $('wardrobeGroupList');
  const wardrobeGroupForm = $('wardrobeGroupForm');
  const wardrobeGroupName = $('wardrobeGroupName');
  const wardrobeGroupMembers = $('wardrobeGroupMembers');
  const batchMoveDialog = $('modalBatchMove');
  const settingsDialog = $('modalSettings');
  const matrixGrid = $('matrixGrid');
  const matrixSlotNameForm = $('matrixSlotNameForm');
  const matrixSaveDialog = $('modalMatrixSave');
  const matrixDescription = $('matrixSynthPrompt');
  // 预览框独立清空，临时提示词不属于套装草稿，不触发丢弃警告。
  const matrixDraftFields = sh.querySelectorAll(':is(#matrixPaneBasic,#matrixPaneAI) :is(input,select,textarea):not([data-workshop-preview])');
  /**
   * 清空当前工坊的临时提示词，避免切换服饰或套装时带入上一件的内容。
   * @param {string} prefix 视觉工坊所在面板的 ID 前缀。
   * @returns {void}
   */
  const resetWorkshopPreview = prefix => {
    for (const field of $(`${prefix}PaneAI`).querySelectorAll('[data-workshop-preview]')) field.value = '';
  };
  const pickerWardrobe = $('pickerWardrobe');
  $('modalMatrixNewDraft').setAttribute('aria-describedby', 'matrixNewDraftPrompt');
  $('modalMatrixResetDefaults').setAttribute('aria-describedby', 'matrixResetDefaultsPrompt');
  // 网格与列表使用同一张卡片，按服饰 ID 定位挂载节点。
  const cardsById = new Map();
  const toastStates = new WeakMap();
  let activeItemId;
  let panelTrigger;
  let panelNoticeTimer;
  let detailTrigger;
  let wardrobeDeleteTrigger;
  let pendingDeletion = new Set();
  let currentSlotId;
  let pickerFilterOwner = 'ALL';
  let pickerFilterCat = 'ALL';
  let matrixOutfitId;
  let matrixDescriptionEdited = false;

  const MODAL_MAP = {
    'open-combine-modal': 'modalCombine',
    'open-logs': 'modalLogs',
    'open-settings': 'modalSettings',
  };
  let wardrobeOperationDialog;
  const wardrobeOperationStatus = PD.createElement('p');
  wardrobeOperationStatus.className = 'wardrobe-operation-status';
  wardrobeOperationStatus.setAttribute('role', 'status');
  wardrobeOperationStatus.tabIndex = -1;

  /**
   * 在文件读写期间锁住操作界面并显示当前进度，避免重复上传或覆盖正在处理的草稿。
   * @param {HTMLDialogElement} dialog 当前衣柜面板或弹窗。
   * @param {string} message 等待时显示的操作状态。
   * @returns {(() => void)|undefined} 用于在 finally 中解锁的函数。
   */
  const beginWardrobeOperation = (dialog, message) => {
    if (wardrobeOperationDialog) return;
    wardrobeOperationDialog = dialog;
    const focus = sh.activeElement;
    const regions = dialog === panel ? panel.querySelectorAll(':scope > :is(.top, #wsGallery, #wsMatrix)')
      : [dialog.querySelector('.modal')];
    for (const region of regions) region.inert = true;
    dialog.dataset.busy = 'true';
    dialog.append(wardrobeOperationStatus);
    wardrobeOperationStatus.textContent = message;
    wardrobeOperationStatus.focus({ preventScroll: true });

    /**
     * 结束操作并恢复控件，后续的关闭或页面切换可接管焦点。
     * @returns {void}
     */
    return () => {
      wardrobeOperationDialog = undefined;
      delete dialog.dataset.busy;
      wardrobeOperationStatus.remove();
      for (const region of regions) region.inert = false;
      if (focus?.isConnected) focus.focus({ preventScroll: true });
    };
  };

  /** 按弹窗 ID 打开项目弹窗，清除上一次提交的提示。 */
  const openModal = id => {
    if (wardrobeOperationDialog) return;
    const dialog = $(id);
    clearModalToast(dialog);
    dialog.showModal();
  };

  /**
   * 关闭弹窗并清理临时预览，将衣柜删除弹窗的焦点归还原操作行。
   * @param {HTMLDialogElement} [dialog] 要关闭的弹窗，默认使用当前最上层弹窗。
   * @returns {void}
   */
  const closeModal = (dialog = wardrobeDeleteDialog.open ? wardrobeDeleteDialog : sh.querySelector('.backdrop[open]')) => {
    if (!dialog || wardrobeOperationDialog) return;
    if (dialog.id === 'modalInspectorLeave') inspectorLeaveAction = undefined;
    if (dialog.id === 'modalPickAddWardrobe') startItemAfterWardrobeChoice = undefined;
    if (dialog.id === 'modalIO') pendingImport = pendingExport = undefined;
    if (dialog === settingsDialog) applySettings();
    if (dialog === addOutfitDialog) syncAddImagePreviews(false);
    if (dialog.id === 'modalLightbox') {
      const image = $('lbImage');
      delete dialog.dataset.imageSide;
      delete image.dataset.imageFallbackId;
      image.removeAttribute('src');
    }
    clearModalToast(dialog);
    dialog.close();
    if (dialog === wardrobeDeleteDialog) {
      wardrobeDeleteTrigger.focus({ preventScroll: true });
      wardrobeDeleteTrigger = undefined;
    }
  };

  /**
   * 清除弹窗的提示和相关监听，让全屏图片预览也能共用弹窗开关流程。
   * @param {HTMLDialogElement} dialog 可能带有提示气泡的弹窗。
   * @returns {void}
   */
  const clearModalToast = dialog => {
    const toast = dialog.querySelector('.modal-toast');
    if (!toast) return;
    const { kind } = toast.dataset;
    if (!kind) return;
    const { field, stopTracking, timer } = toastStates.get(toast);
    stopTracking?.();
    field?.removeAttribute('aria-invalid');
    field?.removeAttribute('aria-errormessage');
    clearTimeout(timer);
    toastStates.delete(toast);
    toast.querySelector(kind === 'error' ? '[role="alert"]' : '[role="status"]').textContent = '';
    delete toast.dataset.kind;
    delete toast.dataset.anchored;
    delete toast.dataset.above;
    delete toast.dataset.offscreen;
  };

  /** 让气泡贴在指定弹窗的出错字段旁，返回清理定位监听及待执行帧的函数。 */
  const trackModalToast = (dialog, toast, field) => {
    const slot = toast.parentElement;
    const body = dialog.querySelector('.modal-b');
    const pane = field.closest('.settings-pane');
    const anchor = field.closest('.wardrobe-group-member') ?? field;
    const editor = field.closest('.wardrobe-group-members') ?? field;
    const controller = new P.AbortController();
    const options = { signal: controller.signal, passive: true };
    let frame = 0;

    /** 按滚动区和字段位置计算气泡坐标，字段滚出可见区时隐藏气泡。 */
    const position = () => {
      frame = 0;
      const rect = anchor.getBoundingClientRect();
      const bodyRect = body.getBoundingClientRect();
      const paneRect = pane?.getBoundingClientRect() ?? bodyRect;
      const top = Math.max(bodyRect.top, paneRect.top);
      const bottom = Math.min(bodyRect.bottom, paneRect.bottom);
      const offscreen = !rect.height || rect.top < top || rect.bottom > bottom;
      toast.toggleAttribute('data-offscreen', offscreen);
      if (offscreen) return;

      const slotRect = slot.getBoundingClientRect();
      const { width, height } = toast.getBoundingClientRect();
      const gap = 8;
      const below = rect.bottom + gap;
      const above = rect.top - height - gap;
      // 列表末行下方空间不足时翻到字段上方，避免遮住底栏按钮。
      const useAbove = below + height > bottom && above >= slot.parentElement.getBoundingClientRect().top + gap;
      const left = Math.max(slotRect.left + 10, Math.min(rect.left, slotRect.right - width - 10));
      const arrow = Math.max(10, Math.min(rect.left + Math.min(20, rect.width / 2) - left - 5, width - 20));
      toast.toggleAttribute('data-above', useAbove);
      toast.style.setProperty('--toast-top', `${(useAbove ? above : below) - slotRect.top}px`);
      toast.style.setProperty('--toast-left', `${left - slotRect.left}px`);
      toast.style.setProperty('--toast-arrow', `${arrow}px`);
    };

    /** 将同一帧内的滚动或缩放合并为一次定位，避免重复读写布局。 */
    const schedule = () => {
      if (!frame) frame = P.requestAnimationFrame(position);
    };
    dialog.addEventListener('scroll', schedule, { ...options, capture: true });
    P.addEventListener('resize', schedule, options);
    /** 用户开始修正当前字段时清除旧提示，由下次提交重新校验。 */
    editor.addEventListener('input', () => clearModalToast(dialog), options);
    position();
    /** 关闭气泡后释放定位监听，避免用旧字段覆盖下一次提示。 */
    return () => {
      controller.abort();
      P.cancelAnimationFrame(frame);
    };
  };

  /** 显示指定弹窗的消息。字段错误贴着控件，成功消息定时从底栏上方收起。 */
  const showModalToast = (dialog, message, kind, field) => {
    clearModalToast(dialog);
    const toast = dialog.querySelector('.modal-toast');
    const state = { field };
    toastStates.set(toast, state);
    toast.dataset.kind = kind;
    const copy = toast.querySelector(kind === 'error' ? '[role="alert"]' : '[role="status"]');
    copy.textContent = message;
    if (field) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-errormessage', copy.id);
      toast.dataset.anchored = '';
      state.stopTracking = trackModalToast(dialog, toast, field);
    }
    if (kind === 'success') {
      state.timer = setTimeout(() => clearModalToast(dialog), 3500);
    }
  };

  /** 显示指定弹窗的错误消息，传入字段时将焦点移到可修正的位置。 */
  const showModalError = (dialog, message, field) => {
    field?.focus();
    showModalToast(dialog, message, 'error', field);
  };

  // 脚本热重载会更换 iframe，但仍共用酒馆页面的文档和内存设置。
  const IMAGE_CLEANUP_PAGE = Symbol.for('zhenxin.wardrobe.image-cleanup-page');

  /**
   * 组装完整衣柜快照，旧图清理清单与移除引用的数据一同提交。
   * @param {object} [changes] 本次提交覆盖的衣柜数据及待清理路径。
   * @returns {object} 可交给酒馆保存的设置。
   */
  const makeStateSnapshot = ({
    items = [...ITEMS_BY_ID.values()], nextSettings = settings, wardrobes = [...WARDROBES.values()],
    wardrobeGroups = [...WARDROBE_GROUPS.values()], nextWearSlots = wearSlots,
    keepPlaceholder = defaultWardrobeIsPlaceholder,
    pendingImageCleanup = extensionSettings[STORAGE_KEY]?.pendingImageCleanup ?? [], retiredImages,
  } = {}) => {
    if (retiredImages?.length) {
      const pending = new Set(pendingImageCleanup);
      for (const path of retiredImages) {
        if (path?.startsWith(USER_IMAGE_ROOT)) pending.add(path);
      }
      pendingImageCleanup = [...pending];
    }
    return {
      items, settings: nextSettings, wardrobeGroups, wearSlots: nextWearSlots,
      wardrobes: keepPlaceholder && !items.length ? [] : wardrobes, pendingImageCleanup,
    };
  };

  /**
   * 将保存反馈显示在本次操作所在的面板或弹窗。
   * @param {HTMLDialogElement|null} dialog 本次操作所在弹窗。
   * @param {string} message 说明当前保存结果的提示。
   * @returns {void}
   */
  const showStateSaveError = (dialog, message) => {
    if (listeners.signal.aborted) return;
    if (dialog) showModalError(dialog, message);
    else showPanelNotice(message);
  };

  /**
   * 同步替换内存快照并交给酒馆后台保存，调用方可立即发布本次变更。
   * @param {HTMLDialogElement|null} dialog 错误提示所在弹窗。
   * @param {object} [changes] 本次提交覆盖的衣柜数据。
   * @returns {boolean} 酒馆是否接受本次保存请求。
   */
  const persistState = (dialog, changes) => {
    if (listeners.signal.aborted) return false;
    const previous = extensionSettings[STORAGE_KEY];
    const snapshot = makeStateSnapshot(changes);
    try {
      extensionSettings[STORAGE_KEY] = snapshot;
      saveSettingsDebounced();
    } catch (error) {
      if (previous === undefined) delete extensionSettings[STORAGE_KEY];
      else extensionSettings[STORAGE_KEY] = previous;
      console.warn('[甄心甄意·衣柜] 无法请求保存设置', error);
      showStateSaveError(dialog, '无法保存衣柜设置，请重试。');
      return false;
    }
    if (snapshot.items.length || snapshot.wardrobes.length) defaultWardrobeIsPlaceholder = false;
    if (dialog) clearModalToast(dialog);
    return true;
  };

  /**
   * 只清理新页面从已保存快照加载的旧图，避免热重载误把内存变更当成已保存数据。
   * @returns {Promise<void>} 本次清理结束，失败的路径留待下次完整打开酒馆。
   */
  const cleanRetiredImagesOnPageOpen = async () => {
    if (PD[IMAGE_CLEANUP_PAGE]) return;
    PD[IMAGE_CLEANUP_PAGE] = true;
    const pending = savedState.pendingImageCleanup;
    if (!pending?.length) return;

    const references = referencedImagePaths();
    const signal = P.AbortSignal.any([listeners.signal, P.AbortSignal.timeout(12000)]);
    const completed = new Set();
    await Promise.all(pending.map(async path => {
      // 共享图片仍在使用，保留清单项，等最后一个引用移除后再清理。
      if (references.has(path)) return;
      if (await deleteServerImage(path, references, signal)) completed.add(path);
    }));
    if (listeners.signal.aborted || !completed.size) return;

    // 删除请求期间可能又有图片被替换，必须基于最新快照保留新增的清理项。
    const pendingImageCleanup = extensionSettings[STORAGE_KEY].pendingImageCleanup.filter(path => !completed.has(path));
    persistState(null, { pendingImageCleanup });
  };
  const ITEM_TAG_PREFIX = /^(?:#\s*)+/;

  /**
   * 整理表单标签，保留首次出现的顺序。
   * @param {string[]} tags 用户输入的标签。
   * @returns {string[]} 无前缀、空白和重复项的标签。
   */
  const normalizeItemTags = tags => [...new Set(tags.map(tag => tag.trim().replace(ITEM_TAG_PREFIX, '').trim()).filter(Boolean))];

  /**
   * 比较两份可序列化的详情表单快照，提取用户真正改动的字段。
   * @param {object} baseline 已保存值在控件中的初始表示。
   * @param {object} fields 当前表单值。
   * @returns {object} 可合并到最新单品的补丁。
   */
  const diffItemDraft = (baseline, fields) => Object.fromEntries(
    Object.entries(fields).filter(([key, value]) => !equalBackupValue(baseline[key], value)),
  );

  /**
   * 将已提交的快捷状态合并进详情，保留用户尚未提交的归属或分类。
   * @param {object} baseline 已保存字段的控件值。
   * @param {{owner: string, category: string}} draft 当前归属和分类控件的值。
   * @param {object} item 快捷操作后的单品。
   * @returns {{baseline: object, owner: string, category: string}} 更新后的基准与控件值。
   */
  const mergeItemShortcut = (baseline, draft, item) => ({
    baseline: { ...baseline, owner: item.owner, category: item.category },
    owner: draft.owner === baseline.owner ? item.owner : draft.owner,
    category: draft.category === baseline.category ? item.category : draft.category,
  });

  /**
   * 统计引用被删单品的保留套装。
   * @param {Iterable<object>} items 当前库存。
   * @param {Set<string>} ids 本次删除的单品 ID。
   * @returns {number} 受影响的套装数。
   */
  const countAffectedOutfits = (items, ids) => {
    let count = 0;
    for (const item of items) {
      if (!ids.has(item.id) && getItemOutfit(item)?.slots.some(slot => ids.has(slot.itemId))) count++;
    }
    return count;
  };

  /**
   * 生成删除后的库存，只替换槽位引用发生变化的套装记录。
   * @param {Map<string, object>} current 已提交库存。
   * @param {Set<string>} ids 本次删除的单品 ID。
   * @returns {Map<string, object>} 清除删除项及其引用后的库存。
   */
  const stageItemDeletion = (current, ids) => {
    const next = new Map();
    for (const [id, item] of current) {
      if (ids.has(id)) continue;
      const outfit = getItemOutfit(item);
      if (!outfit?.slots.some(slot => ids.has(slot.itemId))) {
        next.set(id, item);
        continue;
      }
      const slots = outfit.slots.map(slot => ids.has(slot.itemId) ? { ...slot, itemId: null } : slot);
      next.set(id, { ...item, extra: { ...item.extra, outfit: { ...outfit, slots } } });
    }
    return next;
  };

  /**
   * 建立提交后同步发布的服饰库存，存储适配器由宿主提供。
   * @param {Iterable<object>} initial 初始服饰。
   * @param {(dialog: object|null, changes: object) => boolean} persist 统一提交入口。
   * @returns {object} 库存读接口、订阅与写入操作。
   */
  const createItemStore = (initial, persist) => {
    let items = new Map(Array.from(initial, item => [item.id, item]));
    const subscribers = new Set();

    /**
     * 按最新库存计算变更，在同一次调用里提交和发布，让连点的下一次操作读到新值。
     * @param {(current: Map<string, object>) => Map<string, object>|undefined} stage 库存变更计算。
     * @param {object} [options] 当前弹窗、同行写入的配置及提交后的视图信息。
     * @returns {boolean} 是否成功提交，未找到目标或保存请求被拒绝时返回 false。
     */
    const commit = (stage, { dialog = null, changes, type = 'inventory', ids, onCommit } = {}) => {
      const next = stage(items);
      if (!next) return false;
      if ((next !== items || changes) && !persist(dialog, { ...changes, items: [...next.values()] })) return false;
      items = next;
      onCommit?.();
      for (const subscriber of subscribers) subscriber({ type, ids });
      return true;
    };

    /**
     * 订阅已提交变更，并返回解除订阅的函数。
     * @param {(change: object) => void} subscriber 处理已提交变更的回调。
     * @returns {() => boolean} 删除该订阅的函数。
     */
    const subscribe = subscriber => {
      subscribers.add(subscriber);
      return () => subscribers.delete(subscriber);
    };

    /**
     * 批量创建单品，保留调用者指定的候选状态，同一批次内 ID 也必须唯一。
     * @param {Iterable<object>} records 待新建的服饰记录。
     * @param {object} [options] 提交和发布选项。
     * @returns {boolean} 是否成功提交。
     */
    const createItems = (records, options) => commit(current => {
      const next = new Map(current);
      for (const item of records) {
        const title = item.title.trim();
        if (!title || next.has(item.id)) return undefined;
        next.set(item.id, { ...item, title, tags: normalizeItemTags(item.tags) });
      }
      return next;
    }, options);

    /**
     * 批量将补丁合并到最新单品，未改变的字段保留原值。
     * @param {Iterable<[string, object]>} patches 服饰 ID 与该件的字段补丁。
     * @param {object} [options] 提交和发布选项。
     * @returns {boolean} 是否成功提交。
     */
    const updateItems = (patches, options) => commit(current => {
      const next = new Map(current);
      for (const [id, patch] of patches) {
        const saved = current.get(id);
        if (!saved) return undefined;
        const item = { ...saved, ...patch, id };
        if (Object.hasOwn(patch, 'title')) {
          item.title = item.title.trim();
          if (!item.title) return undefined;
        }
        if (Object.hasOwn(patch, 'tags')) item.tags = normalizeItemTags(item.tags);
        next.set(id, item);
      }
      return next;
    }, options);

    /**
     * 成批删除单品，将套装引用清理和待清理图片一同提交。
     * @param {Iterable<string>} ids 待删除服饰的 ID。
     * @param {object} [options] 提交和发布选项。
     * @returns {boolean} 是否成功提交。
     */
    const deleteItems = (ids, options) => {
      const targets = new Set(ids);
      const retiredImages = [];
      for (const id of targets) {
        const item = items.get(id);
        if (item?.frontImg) retiredImages.push(item.frontImg);
        if (item?.backImg) retiredImages.push(item.backImg);
      }
      return commit(current => stageItemDeletion(current, targets), {
        ...options, changes: { ...options?.changes, retiredImages }, ids: targets, type: 'delete',
      });
    };

    /**
     * 用同一个目标状态更新选中的服饰，已被删除的目标直接跳过。
     * @param {Iterable<string>} ids 操作目标。
     * @param {'user'|'char'} [target] 候选的一方，省略时切换收藏。
     * @param {boolean} [enabled] 显式指定状态，省略时全部已有则取消，否则统一加入。
     * @returns {boolean} 是否成功提交。
     */
    const shortcut = (ids, target, enabled) => {
      const targets = new Set(ids);
      const field = target ? EQUIPPED_FIELDS[target] : 'fav';
      return commit(current => {
        let nextEnabled = enabled;
        if (nextEnabled === undefined) {
          nextEnabled = false;
          // 只要有一件未启用就统一加入，避免对混合选区逐件反转。
          for (const id of targets) {
            const item = current.get(id);
            if (item && !item[field]) {
              nextEnabled = true;
              break;
            }
          }
        }
        let next = current;
        for (const id of targets) {
          const item = current.get(id);
          if (!item || item[field] === nextEnabled) continue;
          if (next === current) next = new Map(current);
          // 候选池与归属页独立，切换开关时保留归属和另一方状态。
          next.set(id, { ...item, [field]: nextEnabled });
        }
        return next;
      }, { type: 'shortcut', ids: targets });
    };

    /**
     * 批量移动到真实衣柜，迁移衣柜时可同时保存衣柜及组合配置。
     * @param {string} wardrobeId 已选实际衣柜的 ID。
     * @param {Iterable<string>} ids 待移动服饰的 ID。
     * @param {object} [options] 提交和发布选项。
     * @returns {boolean} 是否成功提交。
     */
    const moveItems = (wardrobeId, ids, options) => {
      const targets = new Set(ids);
      return commit(current => {
        let next = current;
        for (const id of targets) {
          const item = current.get(id);
          if (!item || item.wardrobeId === wardrobeId) continue;
          if (next === current) next = new Map(current);
          next.set(id, { ...item, wardrobeId });
        }
        return next;
      }, options);
    };

    /**
     * 导入已校验的快照，可在发布前应用随快照一起提交的衣柜与设置。
     * @param {Map<string, object>} records 导入预览生成的完整库存。
     * @param {object} [options] 提交和发布选项。
     * @returns {boolean} 是否成功提交。
     */
    const replaceItems = (records, options) => commit(() => new Map(records), options);

    /** 按服饰 ID 读取已提交记录，目标不存在时返回 undefined。 */
    const get = id => items.get(id);
    /** 按服饰 ID 判断记录是否在已提交库存中，返回布尔值。 */
    const has = id => items.has(id);
    /** 返回已提交服饰的迭代器，供计数和快照读取。 */
    const values = () => items.values();
    /** 返回已提交库存的键值对迭代器，供现有读端复用。 */
    const entries = () => items.entries();
    /** 提交已填写的单件记录和可选提交选项，返回批量新增的结果。 */
    const createItem = (item, options) => createItems([item], options);
    /** 提交指定服饰 ID 的字段补丁和可选提交选项，返回批量更新的结果。 */
    const updateItem = (id, patch, options) => updateItems([[id, patch]], options);
    /** 提交指定服饰 ID 的删除和可选提交选项，返回批量删除的结果。 */
    const deleteItem = (id, options) => deleteItems([id], options);
    /** 切换指定服饰 ID 的收藏，返回提交结果。 */
    const toggleFav = id => shortcut([id]);
    /** 所选全部已收藏时取消，否则全部收藏，返回同批提交结果。 */
    const toggleFavMany = ids => shortcut(ids);
    /** 修改指定服饰 ID 的一方候选状态，省略 enabled 时切换，返回提交结果。 */
    const setEquipped = (id, who, enabled) => shortcut([id], who, enabled);
    /** 批量设置一方候选状态，省略 enabled 时按整组选中状态切换，返回同批提交结果。 */
    const setEquippedMany = (ids, who, enabled) => shortcut(ids, who, enabled);

    return {
      items: {
        get, has, values, [Symbol.iterator]: entries,
        /** 返回已提交的库存总数。 */
        get size() { return items.size; },
      },
      subscribe, createItem, createItems, updateItem, updateItems, deleteItem, deleteItems,
      toggleFav, toggleFavMany, setEquipped, setEquippedMany, moveItems, replaceItems,
    };
  };

  const itemStore = createItemStore(initialItems, persistState);
  const ITEMS_BY_ID = itemStore.items;

  /** 同步开关外观与辅助技术读到的状态。 */
  const setSettingSwitch = (field, enabled) => {
    field.classList.toggle('on', enabled);
    field.setAttribute('aria-checked', String(enabled));
  };

  const wardrobeMgrTabs = wardrobeDialog.querySelectorAll('[data-ui="wardrobe-mgr-tab"]');
  const wardrobeNewGroupButton = wardrobeDialog.querySelector('[data-ui="wardrobe-group-new"]');
  const wardrobeGroupEmpty = $('wardrobeGroupEmpty');

  /**
   * 同步多衣柜管理弹窗的页签计数、底栏统计以及新建组合按钮可用状态。
   * @returns {void}
   */
  const syncWardrobeManagerCounts = () => {
    $('wardrobeTabCount').textContent = String(WARDROBES.size);
    $('wardrobeGroupTabCount').textContent = String(WARDROBE_GROUPS.size);
    $('wardrobeMgrSummary').textContent = `${WARDROBES.size} 个衣柜 · ${WARDROBE_GROUPS.size} 个组合`;
    const canGroup = WARDROBES.size >= 2;
    wardrobeNewGroupButton.disabled = !canGroup;
    wardrobeNewGroupButton.title = canGroup ? '' : '至少需要 2 个衣柜才能创建组合';
  };

  /**
   * 根据组合数量和编辑器显隐更新组合页空状态卡片。
   * @returns {void}
   */
  const syncWardrobeGroupEmptyState = () => {
    const showEmpty = !WARDROBE_GROUPS.size && wardrobeGroupForm.hidden;
    wardrobeGroupEmpty.hidden = !showEmpty;
    if (!showEmpty) return;
    const canGroup = WARDROBES.size >= 2;
    const action = $('wardrobeGroupEmptyAction');
    $('wardrobeGroupEmptyHint').textContent = canGroup
      ? '可将多个衣柜合并为同一视图浏览。'
      : '至少需要 2 个衣柜才能创建组合。';
    action.textContent = canGroup ? '新建组合' : '去添加衣柜';
    action.dataset.ui = canGroup ? 'wardrobe-group-new' : 'wardrobe-mgr-goto-wardrobes';
  };

  /**
   * 切换多衣柜管理弹窗的「单个衣柜 / 组合衣柜」页签。
   * @param {'wardrobes'|'groups'} tabKey 要显示的页签键。
   * @returns {void}
   */
  const switchWardrobeManagerTab = tabKey => {
    const showGroups = tabKey === 'groups';
    for (const button of wardrobeMgrTabs) {
      const selected = button.dataset.wmTab === tabKey;
      button.classList.toggle('on', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    $('wardrobePaneList').hidden = showGroups;
    $('wardrobePaneGroups').hidden = !showGroups;
    clearModalToast(wardrobeDialog);
    syncWardrobeGroupEmptyState();
  };

  /** 按给定衣柜填充下拉菜单，可选的提示项要求用户先选择一个目标。 */
  const fillWardrobeOptions = (select, wardrobes, placeholder) => {
    select.replaceChildren();
    if (placeholder) select.add(new P.Option(placeholder, ''));
    for (const { id, name } of wardrobes) select.add(new P.Option(name, id));
  };

  /** 同步衣柜下拉和存储统计。有组合时用不可选的小标题标明组合入口。 */
  const renderWardrobeOptions = () => {
    fillWardrobeOptions(wardrobeSelect, WARDROBES.values());
    if (WARDROBE_GROUPS.size) {
      // 将组合与单个衣柜放在同一层，避免浏览器给 optgroup 内的选项额外缩进。
      const heading = new P.Option(WARDROBE_GROUP_LABEL, '');
      heading.disabled = true;
      wardrobeSelect.add(heading);
      for (const { id, name } of WARDROBE_GROUPS.values()) {
        const option = new P.Option(name, id);
        option.setAttribute('aria-label', `${WARDROBE_GROUP_LABEL} ${name}`);
        wardrobeSelect.add(option);
      }
    }
    wardrobeSelect.value = wardrobeScope;
    $('statusWardrobe').textContent = wardrobeSelect.selectedOptions[0].textContent;
    const groupCount = WARDROBE_GROUPS.size ? ` · ${WARDROBE_GROUPS.size} 个组合` : '';
    $('storedWardrobeCount').textContent = `${WARDROBES.size} 个衣柜${groupCount}`;
  };

  /** 按衣柜与真实服饰数量生成一行管理控件，名称只作为文本和可访问标签显示。 */
  const wardrobeRowTpl = ({ id, name }, count) => {
    const label = escapeHTML(name);
    const isActive = id === wardrobeScope;
    return `<div class="cfg-row wardrobe-row${isActive ? ' is-active' : ''}" data-wardrobe-id="${escapeHTML(id)}">
      <div class="wardrobe-label">
        <div class="wardrobe-title-row">
          ${icon('folder', 14)}
          <b class="wardrobe-name">${label}</b>
          ${isActive ? '<span class="wb-active-badge">当前</span>' : ''}
          <span class="badge wardrobe-count">${count} 件</span>
        </div>
        <form class="action-row wardrobe-rename" novalidate hidden>
          <input class="inp" aria-label="衣柜名称">
          <button class="btn sm solid" type="submit">保存</button>
          <button class="btn sm" type="button" data-ui="wardrobe-cancel-rename">取消</button>
        </form>
      </div>
      <div class="action-row wardrobe-actions">
        <button class="btn sm" type="button" data-ui="wardrobe-view"${isActive ? ' disabled' : ''}>${isActive ? '当前查看' : '切换查看'}</button>
        <button class="btn sm" type="button" data-ui="wardrobe-rename" aria-label="重命名衣柜 ${label}">${icon('pencil', 12)}重命名</button>
        <button class="btn sm danger" type="button" data-ui="wardrobe-delete" aria-label="删除衣柜 ${label}">${icon('trash', 12)}删除</button>
      </div>
    </div>`;
  };

  /** 根据已保存组合生成查看与编辑入口，成员名称读取最新的衣柜记录。 */
  const renderWardrobeGroups = () => {
    wardrobeGroupList.hidden = !WARDROBE_GROUPS.size;
    wardrobeGroupList.innerHTML = Array.from(WARDROBE_GROUPS.values(), ({ id, name, wardrobeIds }) => {
      const isActive = id === wardrobeScope;
      return `<div class="cfg-row wardrobe-row${isActive ? ' is-active' : ''}" data-group-id="${escapeHTML(id)}">
        <div class="wardrobe-label">
          <div class="wardrobe-title-row">
            ${icon('layers', 14)}
            <b class="wardrobe-name">${escapeHTML(name)}</b>
            ${isActive ? '<span class="wb-active-badge">当前</span>' : ''}
          </div>
          <div class="wardrobe-member-tags">${wardrobeIds.map(key => `<span class="wb-member-pill">${escapeHTML(WARDROBES.get(key).name)}</span>`).join('')}</div>
        </div>
        <div class="action-row wardrobe-actions">
          <button class="btn sm" type="button" data-ui="wardrobe-group-view"${isActive ? ' disabled' : ''}>${isActive ? '当前查看' : '切换查看'}</button>
          ${actionBtn('wardrobe-group-edit', '编辑', 'sm', 'pencil', 12)}
          <button class="btn sm danger" type="button" data-ui="wardrobe-group-delete">${icon('trash', 12)}删除</button>
        </div>
      </div>`;
    }).join('');
    syncWardrobeManagerCounts();
    syncWardrobeGroupEmptyState();
  };

  /** 实时更新组合编辑器中已勾选成员的数量提示。 */
  const syncWardrobeGroupMemberCount = () => {
    const selected = wardrobeGroupMembers.querySelectorAll('input:checked').length;
    $('wardrobeGroupMemberCount').textContent = `已选 ${selected} / ${WARDROBES.size}（至少 2 个）`;
  };

  /** 按指定已选 ID 填充组合的衣柜复选项。未传入时保留编辑中已勾选的成员。 */
  const renderWardrobeGroupMembers = (selected = new Set([...wardrobeGroupMembers.querySelectorAll(':checked')].map(input => input.value))) => {
    wardrobeGroupMembers.innerHTML = Array.from(WARDROBES.values(), ({ id, name }) => `
      <label class="wardrobe-group-member"><input type="checkbox" name="wardrobe" value="${escapeHTML(id)}"${selected.has(id) ? ' checked' : ''}><span>${escapeHTML(name)}</span></label>`).join('');
    syncWardrobeGroupMemberCount();
  };
  wardrobeGroupMembers.addEventListener('change', syncWardrobeGroupMemberCount, listenerOptions);

  /** 打开组合编辑区并回填指定组合，省略组合参数时从空表单开始。 */
  const openWardrobeGroupEditor = group => {
    if (!group && WARDROBES.size < 2) return;
    $('wardrobeGroupEditorTitle').textContent = group ? '编辑组合' : '新建组合';
    wardrobeGroupForm.dataset.groupId = group?.id ?? '';
    wardrobeGroupName.value = group?.name ?? '';
    renderWardrobeGroupMembers(new Set(group?.wardrobeIds));
    clearModalToast(wardrobeDialog);
    wardrobeGroupForm.hidden = false;
    syncWardrobeGroupEmptyState();
    wardrobeGroupName.focus();
  };

  /** 收起当前组合编辑区，将焦点还给新建入口或切换页签按钮。 */
  const closeWardrobeGroupEditor = () => {
    wardrobeGroupForm.hidden = true;
    clearModalToast(wardrobeDialog);
    syncWardrobeGroupEmptyState();
    if (!wardrobeNewGroupButton.disabled) wardrobeNewGroupButton.focus();
    else wardrobeMgrTabs[1].focus();
  };

  /** 按完整库存重建衣柜列表，同步每个衣柜的真实件数。 */
  const renderWardrobeList = () => {
    const counts = new Map();
    for (const { wardrobeId } of ITEMS_BY_ID.values()) counts.set(wardrobeId, (counts.get(wardrobeId) ?? 0) + 1);
    wardrobeList.innerHTML = Array.from(WARDROBES.values(), wardrobe => wardrobeRowTpl(wardrobe, counts.get(wardrobe.id) ?? 0)).join('');
  };

  /** 打开管理弹窗，同步衣柜和组合列表后聚焦新衣柜输入。 */
  const openWardrobeManager = () => {
    renderWardrobeList();
    wardrobeGroupForm.hidden = true;
    renderWardrobeGroups();
    switchWardrobeManagerTab('wardrobes');
    openModal('modalWardrobeMgr');
    createName.focus();
  };

  /** 保存一个新增或更新的衣柜。完整快照写入成功后才替换索引中的记录。 */
  const saveWardrobe = wardrobe => {
    const exists = WARDROBES.has(wardrobe.id);
    const wardrobes = Array.from(WARDROBES.values(), current => current.id === wardrobe.id ? wardrobe : current);
    if (!exists) wardrobes.push(wardrobe);
    if (!persistState(wardrobeDialog, { wardrobes, keepPlaceholder: false })) return false;
    WARDROBES.set(wardrobe.id, wardrobe);
    renderWardrobeOptions();
    renderWardrobeGroups();
    if (!wardrobeGroupForm.hidden) renderWardrobeGroupMembers();
    return true;
  };

  const wardrobeDeleteClothes = $('wardrobeDeleteClothes');
  let wardrobeDeleteImpact;

  /** @param {string} wardrobeId 要检查的衣柜。 @returns {Set<string>} 该衣柜中所有已保存服饰的 ID。 */
  const collectWardrobeItemIds = wardrobeId => {
    const ids = new Set();
    for (const item of ITEMS_BY_ID.values()) if (item.wardrobeId === wardrobeId) ids.add(item.id);
    return ids;
  };

  /** @returns {void} 切换服饰去向的提示，组合影响对两种操作都适用。 */
  const renderWardrobeDeleteDetails = () => {
    const { move, remove, groups } = wardrobeDeleteImpact;
    const message = (wardrobeDeleteClothes.checked ? remove : move) + groups;
    const details = $('wardrobeDeleteDetails');
    details.hidden = !message;
    details.textContent = message;
  };
  wardrobeDeleteClothes.addEventListener('change', renderWardrobeDeleteDetails, listenerOptions);

  /**
   * 打开指定衣柜的删除确认框，默认将服饰移到另一个衣柜。
   * @param {HTMLButtonElement} trigger 管理列表中的删除按钮。
   * @returns {void}
   */
  const openWardrobeDelete = trigger => {
    const { wardrobeId } = trigger.closest('.wardrobe-row').dataset;
    const target = WARDROBES.get(getDefaultWardrobeId(wardrobeId));
    if (!target) return;

    const ids = collectWardrobeItemIds(wardrobeId);
    let updatedGroups = 0, removedGroups = 0;
    for (const { wardrobeIds } of WARDROBE_GROUPS.values()) {
      if (!wardrobeIds.includes(wardrobeId)) continue;
      if (wardrobeIds.length === 2) removedGroups++;
      else updatedGroups++;
    }

    const groups = [];
    if (updatedGroups) groups.push(`将从 ${updatedGroups} 个组合中移除此衣柜。`);
    if (removedGroups) groups.push(`${removedGroups} 个组合将因少于两个衣柜而删除。`);
    const affectedOutfits = ids.size ? countAffectedOutfits(ITEMS_BY_ID.values(), ids) : 0;
    wardrobeDeleteImpact = {
      move: ids.size ? `${ids.size} 件服饰将移到「${target.name}」。` : '',
      remove: `将同时删除 ${ids.size} 件服饰。` + (affectedOutfits ? `将清空 ${affectedOutfits} 个套装中的相关槽位。` : ''),
      groups: groups.join(''),
    };
    wardrobeDeleteTrigger = trigger;
    $('wardrobeDeletePrompt').textContent = `确定删除「${WARDROBES.get(wardrobeId).name}」？`;
    wardrobeDeleteClothes.checked = false;
    wardrobeDeleteClothes.parentElement.hidden = !ids.size;
    renderWardrobeDeleteDetails();
    clearModalToast(wardrobeDialog);
    openModal('modalWardrobeDelete');
    // 默认聚焦取消，避免打开确认框后再次按 Enter 就删除衣柜。
    wardrobeDeleteDialog.querySelector('.modal-f [data-ui="close-modals"]').focus();
  };

  /**
   * 一次提交衣柜、组合和服饰变更，成功后就地更新管理列表。
   * @returns {void}
   */
  const deleteWardrobe = () => {
    if (!wardrobeDeleteTrigger) return;
    const row = wardrobeDeleteTrigger.closest('.wardrobe-row');
    const { wardrobeId } = row.dataset;
    const destinationId = getDefaultWardrobeId(wardrobeId);
    if (!destinationId) return;
    const ids = collectWardrobeItemIds(wardrobeId);
    const removeClothes = wardrobeDeleteClothes.checked;
    const wardrobes = [...WARDROBES.values()].filter(wardrobe => wardrobe.id !== wardrobeId);
    const wardrobeGroups = [];
    for (const group of WARDROBE_GROUPS.values()) {
      const wardrobeIds = group.wardrobeIds.filter(id => id !== wardrobeId);
      // 组合至少包含两个衣柜。保留有效组合的原 ID，让现有下拉选择仍可用。
      if (wardrobeIds.length >= 2) wardrobeGroups.push({ ...group, wardrobeIds });
    }
    const resetSelection = wardrobeScope === wardrobeId || WARDROBE_GROUPS.get(wardrobeScope)?.wardrobeIds.includes(wardrobeId);
    const options = {
      dialog: wardrobeDeleteDialog, changes: { wardrobes, wardrobeGroups },
      /** @returns {void} 在库存发布前切换衣柜范围并清理失效的界面选择。 */
      onCommit: () => {
        WARDROBES.delete(wardrobeId);
        WARDROBE_GROUPS.clear();
        for (const group of wardrobeGroups) WARDROBE_GROUPS.set(group.id, group);
        if (!WARDROBES.has(wardrobeScope) && !WARDROBE_GROUPS.has(wardrobeScope)) wardrobeScope = destinationId;
        if (resetSelection) {
          clearInspectorDraft();
          activeItemId = undefined;
          detailTrigger = null;
          batchIds.clear();
          panel.classList.remove('detail-open');
        }
        if (removeClothes) clearDeletedItemSelection(ids);
      },
    };
    // 共用库存提交入口，避免只保存了衣柜删除却没有保存服饰或套装的变更。
    const submitted = removeClothes ? itemStore.deleteItems(ids, options) : itemStore.moveItems(destinationId, ids, options);
    if (!submitted) return;

    const adjacent = row.nextElementSibling ?? row.previousElementSibling;
    closeModal(wardrobeDeleteDialog);
    renderWardrobeList();
    renderWardrobeGroups();
    if (!wardrobeGroupForm.hidden) {
      const { groupId } = wardrobeGroupForm.dataset;
      if (groupId && !WARDROBE_GROUPS.has(groupId)) wardrobeGroupForm.hidden = true;
      else renderWardrobeGroupMembers();
    }
    renderWardrobeOptions();
    const targetRow = wardrobeList.querySelector(`[data-wardrobe-id="${P.CSS.escape(adjacent.dataset.wardrobeId)}"]`);
    targetRow?.querySelector(WARDROBES.size > 1 ? '[data-ui="wardrobe-delete"]' : '[data-ui="wardrobe-rename"]')?.focus();
    showModalToast(wardrobeDialog, '衣柜已删除。', 'success');
  };

  /** 从指定输入校验衣柜或组合名称，返回去空白后的有效值，失败时显示本插件的错误。 */
  const readWardrobeName = (input, records, currentId, kind) => {
    const name = input.value.trim();
    let error;
    if (!name) error = `请输入${kind}名称。`;
    else if (Array.from(records.values()).some(record => record.id !== currentId && record.name === name)) error = `已存在同名${kind}。`;
    if (error) {
      showModalError(wardrobeDialog, error, input);
      return '';
    }
    return name;
  };

  /** 写入指定的组合更改。省略组合时删除该 ID，若正在查看则回到默认衣柜。 */
  const saveWardrobeGroup = (id, group) => {
    const next = new Map(WARDROBE_GROUPS);
    if (group) next.set(id, group);
    else next.delete(id);
    if (!persistState(wardrobeDialog, { wardrobeGroups: [...next.values()] })) return false;
    const previous = WARDROBE_GROUPS.get(id);
    if (group) WARDROBE_GROUPS.set(id, group);
    else WARDROBE_GROUPS.delete(id);
    const scopeChanged = wardrobeScope === id && (!group || previous.wardrobeIds.length !== group.wardrobeIds.length
      || previous.wardrobeIds.some((key, index) => key !== group.wardrobeIds[index]));
    if (!group && wardrobeScope === id) {
      wardrobeScope = getDefaultWardrobeId();
      renderWardrobeList();
    }
    renderWardrobeGroups();
    renderWardrobeOptions();
    if (scopeChanged) refreshWardrobeView(true);
    return true;
  };

  /** 切换指定行的名称编辑状态，在打开和关闭时把焦点放回对应控件。 */
  const setWardrobeEditor = (row, editing) => {
    const label = row.querySelector('.wardrobe-name');
    const form = row.querySelector('.wardrobe-rename');
    const button = row.querySelector('[data-ui="wardrobe-rename"]');
    row.classList.toggle('is-editing', editing);
    form.hidden = !editing;
    clearModalToast(wardrobeDialog);
    if (editing) {
      const input = form.querySelector('input');
      input.value = label.textContent;
      input.focus();
      input.select();
    } else button.focus();
  };

  /** 行内重命名按下 Esc 时只退出当前编辑，避免直接关闭多衣柜管理弹窗。 */
  wardrobeList.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.isComposing) return;
    const renameForm = event.target.closest('.wardrobe-rename');
    if (!renameForm || renameForm.hidden) return;
    event.preventDefault();
    event.stopPropagation();
    setWardrobeEditor(renameForm.closest('.wardrobe-row'), false);
  }, listenerOptions);

  let startItemAfterWardrobeChoice;

  /**
   * 打开手动添加服饰表单并恢复草稿的图片预览，组合衣柜内可选择具体存放位置。
   * @returns {void}
   */
  const openAddOutfit = () => {
    const group = WARDROBE_GROUPS.get(wardrobeScope);
    const target = $('addWardrobe');
    if (group) fillAddWardrobeOptions(target, group);
    target.disabled = target.parentElement.hidden = !group;
    $('addOwner').value = currentGalleryOwner();
    openModal('modalAddOutfit');
    if (addOutfitDialog.open) syncAddImagePreviews(true);
  };

  /**
   * 为组合衣柜列出成员，仍可使用上次选过且属于本组合的衣柜。
   * @param {HTMLSelectElement} target 当前弹窗的衣柜选项控件。
   * @param {object} group 当前组合。
   * @returns {void}
   */
  const fillAddWardrobeOptions = (target, group) => {
    const previous = target.value;
    fillWardrobeOptions(target, group.wardrobeIds.map(id => WARDROBES.get(id)), '请选择衣柜');
    if (group.wardrobeIds.includes(previous)) target.value = previous;
  };

  /**
   * 从画廊粘贴时沿用直接添加，只有组合衣柜需要先选定成员。
   * @param {(wardrobeId: string) => Promise<void>} start 选定目标衣柜后保存粘贴图片。
   * @returns {void}
   */
  const chooseWardrobeForPastedItem = start => {
    const group = WARDROBE_GROUPS.get(wardrobeScope);
    if (!group) {
      void start(wardrobeScope);
      return;
    }
    fillAddWardrobeOptions($('pickAddWardrobe'), group);
    startItemAfterWardrobeChoice = start;
    openModal('modalPickAddWardrobe');
  };

  const apiPane = $('paneApiPresets');
  const apiPresetSelect = $('settingsApiPresetSelect');
  const selectPresetBinding = $('settingsSelectApiPreset');
  const visionPresetBinding = $('settingsVisionApiPreset');
  const apiPresetDelete = $('settingsPresetDelete');
  const apiPresetDeleteDialog = $('modalApiPresetDelete');
  const apiPresetDeletePrompt = $('settingsPresetDeletePrompt');
  // 读屏在焦点落到取消按钮时也能读出待删除的预设名称。
  apiPresetDeleteDialog.setAttribute('aria-describedby', apiPresetDeletePrompt.id);
  const settingsProtocol = $('settingsProtocol');
  const settingsTavernRow = $('settingsTavernRow');
  const settingsTavernPreset = $('settingsTavernPreset');
  const settingsTavernCustom = $('settingsTavernCustom');
  const settingsKey = $('settingsApiKey');
  const settingsToggleKey = $('settingsToggleKey');
  const settingsTempRange = $('settingsTempRange');
  const settingsTempNumber = $('settingsTempNumber');
  const settingsAdvanced = $('settingsAdvanced');
  const settingsModelList = $('settingsModelList');
  const settingsFetchModels = $('settingsFetchModels');
  const settingsTestConnection = $('settingsTestConnection');
  const directApiControls = apiPane.querySelectorAll('[data-direct-api]');
  const apiTestResult = apiPane.querySelector('.test-result');
  const apiTestMessage = apiTestResult.lastElementChild;
  const API_PROFILE_CUSTOM = '__custom__';
  // 字段映射在收集、回填与错误定位间共用，弹窗草稿不经由存档对象。
  const apiEditorFields = {
    name: $('settingsPresetName'), protocol: settingsProtocol, baseUrl: $('settingsBaseUrl'),
    apiKey: settingsKey, model: $('settingsModel'), temperature: settingsTempNumber,
    maxTokens: $('settingsMaxTokens'), contextLength: $('settingsContextLength'), timeoutSec: $('settingsTimeout'),
  };
  let apiDraft;
  let apiProfileNames = [];
  let apiEditorRequest;

  /** @returns {object} 当前由表单编辑的草稿预设。 */
  function currentApiPreset() {
    return apiDraft.presets.find(preset => preset.id === apiDraft.editingId);
  }

  /** @returns {string} 选中的酒馆连接名，或手动输入的名称。 */
  function readApiProfileName() {
    return settingsTavernPreset.value === API_PROFILE_CUSTOM
      ? settingsTavernCustom.value : settingsTavernPreset.value;
  }

  /**
   * 保存切换前的表单内容，非法数字仍作为待修正的草稿留存。
   * @returns {object} 对应的内存草稿项。
   */
  function commitEditorToDraft() {
    const preset = currentApiPreset();
    for (const [key, field] of Object.entries(apiEditorFields)) {
      preset[key] = field.type === 'number' ? field.valueAsNumber : field.value;
    }
    preset.tavernPresetName = readApiProfileName();
    return preset;
  }

  /**
   * 创建一项选项，预设和模型名称由宿主或用户提供，作为文本写入。
   * @param {string} value 选项值。
   * @param {string} [label] 显示名称。
   * @returns {HTMLOptionElement} 可加入下拉框的选项。
   */
  function apiOption(value, label = value) {
    const option = PD.createElement('option');
    option.value = value;
    option.textContent = label;
    return option;
  }

  /**
   * 用独立下拉框展示完整模型列表，避免已填写的模型名称过滤选项。
   * @param {string[]} [models] 当前连接返回的模型，省略时清空并隐藏下拉框。
   * @returns {void}
   */
  function renderApiModelOptions(models = []) {
    const options = PD.createDocumentFragment();
    if (models.length) {
      options.append(apiOption('', '选择已拉取的模型…'));
      for (const model of models) options.append(apiOption(model));
    }
    settingsModelList.replaceChildren(options);
    settingsModelList.hidden = !models.length;
  }

  /**
   * 重建三个预设下拉框，各自保留编辑项或场景绑定。
   * @returns {void}
   */
  function renderPresetSelects() {
    const { presets, bindings, editingId } = apiDraft;
    for (const [field, selected] of [
      [apiPresetSelect, editingId], [selectPresetBinding, bindings.selectPresetId], [visionPresetBinding, bindings.visionPresetId],
    ]) {
      const options = PD.createDocumentFragment();
      for (const { id, name } of presets) options.append(apiOption(id, name.trim() || '(未命名)'));
      field.replaceChildren(options);
      field.value = selected;
    }
    apiPresetDelete.disabled = presets.length <= 1;
  }

  /**
   * 同步当前协议的可见控件，隐藏的直连字段仍保留在草稿中。
   * @returns {void}
   */
  function syncSettingsProtocol() {
    const protocol = settingsProtocol.value;
    const profile = protocol === 'tavern_preset';
    settingsTavernRow.hidden = !profile;
    settingsTavernCustom.hidden = !profile || settingsTavernPreset.value !== API_PROFILE_CUSTOM;
    for (const control of directApiControls) control.hidden = protocol !== 'openai';
  }

  /**
   * 刷新宿主配置选项，列表之外的名称仍能通过手动项回填。
   * @param {string} name 当前草稿指定的连接配置名称。
   * @returns {void}
   */
  function renderApiProfileNames(name) {
    const options = PD.createDocumentFragment();
    for (const entry of apiProfileNames) options.append(apiOption(entry));
    options.append(apiOption(API_PROFILE_CUSTOM, '手动输入预设名称…'));
    settingsTavernPreset.replaceChildren(options);
    settingsTavernPreset.value = apiProfileNames.includes(name) ? name : API_PROFILE_CUSTOM;
    settingsTavernCustom.value = name;
    syncSettingsProtocol();
  }

  /**
   * 切换密钥遮罩及其读屏状态，重新渲染预设时恢复为密码态。
   * @param {boolean} visible 是否临时显示密钥。
   * @returns {void}
   */
  function setApiKeyVisibility(visible) {
    settingsKey.type = visible ? 'text' : 'password';
    settingsToggleKey.setAttribute('aria-pressed', String(visible));
  }

  /** @returns {void} 将当前编辑项回填到表单，由该项重新拉取自己的模型列表。 */
  function renderApiEditor() {
    const preset = currentApiPreset();
    for (const [key, field] of Object.entries(apiEditorFields)) {
      const value = preset[key];
      field.value = field.type === 'number' && !Number.isFinite(value) ? '' : String(value);
    }
    settingsTempRange.value = settingsTempNumber.value;
    setApiKeyVisibility(false);
    renderApiModelOptions();
    renderApiProfileNames(preset.tavernPresetName);
  }

  /**
   * 显示可读状态，圆点颜色仅辅助区分，读屏通过状态文字得到同一反馈。
   * @param {string} [state] 当前测试状态键。
   * @param {string} [message] 状态文本。
   * @returns {void}
   */
  function setApiTestResult(state = 'idle', message = '未测试') {
    apiTestResult.dataset.state = state;
    apiTestMessage.textContent = message;
  }

  /**
   * 结束指定请求的按钮状态，迟到的请求不能清除另一项请求的加载状态。
   * @param {object} request 需要结束的请求令牌。
   * @returns {void}
   */
  function finishApiEditorRequest(request) {
    if (request !== apiEditorRequest) return;
    apiEditorRequest = undefined;
    request.button.disabled = false;
    request.button.textContent = request.label;
    request.button.removeAttribute('aria-busy');
  }

  /** @returns {void} 先撤销令牌再中断，旧响应无法更新当前编辑器。 */
  function cancelApiEditorRequest() {
    const request = apiEditorRequest;
    if (!request) return;
    finishApiEditorRequest(request);
    request.controller.abort();
    if (request.button === settingsTestConnection) setApiTestResult();
  }
  listeners.signal.addEventListener('abort', cancelApiEditorRequest, { once: true });

  /**
   * 切到指定预设并清除上一项的网络状态。调用前由事件或校验入口提交原表单。
   * @param {string} id 要开始编辑的草稿 ID。
   * @returns {void}
   */
  function selectApiEditor(id) {
    cancelApiEditorRequest();
    setApiTestResult();
    clearModalToast(settingsDialog);
    apiDraft.editingId = id;
    renderPresetSelects();
    renderApiEditor();
  }

  /** @returns {void} 弹窗回填与关闭时重建草稿，并收起高级控制。 */
  function resetApiDraft() {
    const bindings = { ...settings.sceneBindings };
    apiDraft = { presets: structuredClone(settings.apiPresets), bindings, editingId: bindings.selectPresetId };
    apiProfileNames = [];
    settingsAdvanced.open = false;
    selectApiEditor(bindings.selectPresetId);
  }

  /**
   * 返回不冲突的新预设名称，新建和复制都保留已有预设名称。
   * @param {Set<string>} names 已占用的名称。
   * @param {string} prefix 新建名称的前缀或副本的完整名称。
   * @param {number} [start] 开始尝试的编号，复制可先尝试不加编号。
   * @returns {string} 可直接加入草稿的名称。
   */
  function availableApiPresetName(names, prefix, start = 0) {
    let index = start;
    let name = index ? prefix + ' ' + index : prefix;
    while (names.has(name)) name = prefix + ' ' + ++index;
    return name;
  }

  /**
   * 新建或复制一项独立草稿，用户可立即继续填写名称。
   * @param {boolean} copy 是否复制当前预设及其密钥。
   * @returns {void}
   */
  function addApiPreset(copy) {
    const current = commitEditorToDraft();
    const preset = copy ? structuredClone(current) : createDefaultApiPreset();
    const ids = new Set(apiDraft.presets.map(({ id }) => id));
    const names = new Set(apiDraft.presets.map(({ name }) => name.trim()));
    do { preset.id = createId('preset-'); } while (ids.has(preset.id));
    preset.name = copy
      ? availableApiPresetName(names, (current.name.trim() || '(未命名)') + ' (副本)')
      : availableApiPresetName(names, '新建 API 预设', 1);
    apiDraft.presets.push(preset);
    selectApiEditor(preset.id);
    apiEditorFields.name.focus();
  }

  /** 确认后移除当前草稿并修复场景绑定。 @returns {void} */
  function deleteApiPreset() {
    if (!apiPresetDeleteDialog.open || apiDraft.presets.length <= 1) return;
    closeModal(apiPresetDeleteDialog);
    const { presets, bindings, editingId } = apiDraft;
    const index = presets.findIndex(preset => preset.id === editingId);
    presets.splice(index, 1);
    if (bindings.selectPresetId === editingId) bindings.selectPresetId = presets[0].id;
    if (bindings.visionPresetId === editingId) bindings.visionPresetId = presets[0].id;
    // 删除后保留列表中的相邻位置，并将焦点放回可用的预设选择框。
    selectApiEditor(presets[Math.min(index, presets.length - 1)].id);
    apiPresetSelect.focus({ preventScroll: true });
  }

  /**
   * 去掉名称、接口地址和模型字段两端的空白，供请求和存档使用。
   * @param {object} preset 已校验的草稿项。
   * @returns {object} 可持久化且与草稿独立的预设。
   */
  function savedApiPreset(preset) {
    return {
      ...preset, name: preset.name.trim(), baseUrl: preset.baseUrl.trim(), model: preset.model.trim(),
      tavernPresetName: preset.tavernPresetName.trim(),
    };
  }

  /**
   * 找到当前预设的首个问题。模型列表不依赖名称、模型或数值草稿。
   * @param {object} preset 待校验预设。
   * @param {Map<string, number>|undefined} nameCounts 草稿名称出现次数，拉取模型时省略。
   * @param {'save'|'test'|'models'} [operation] 当前入口，只有保存检查仅用于存档的上下文长度。
   * @returns {{key: string, message: string}|undefined} 可定位的第一个错误。
   */
  function apiPresetIssue(preset, nameCounts, operation = 'save') {
    const modelsOnly = operation === 'models';
    if (!modelsOnly) {
      const name = preset.name.trim();
      if (!name) return { key: 'name', message: '请输入 API 预设名称。' };
      if (nameCounts.get(name) > 1) return { key: 'name', message: 'API 预设名称不能重复。' };
    }
    if (preset.protocol === 'openai') {
      try {
        readWardrobeBaseUrl(preset.baseUrl);
      } catch (error) {
        return { key: 'baseUrl', message: error.message };
      }
      if (!modelsOnly && !preset.model.trim()) return { key: 'model', message: '请输入模型名称。' };
    }
    if (modelsOnly) return;
    if (preset.protocol === 'tavern_preset' && !preset.tavernPresetName.trim()) {
      return { key: 'tavernPresetName', message: '请输入或选择酒馆连接配置名称。' };
    }
    if (!(preset.temperature >= 0 && preset.temperature <= 2)) {
      return { key: 'temperature', message: '请输入 0–2 之间的采样温度。' };
    }
    if (!Number.isInteger(preset.maxTokens) || preset.maxTokens < 1) {
      return { key: 'maxTokens', message: '最大回复 Token 须为大于等于 1 的整数。' };
    }
    if (operation === 'save' && (!Number.isSafeInteger(preset.contextLength) || preset.contextLength < 1)) {
      return { key: 'contextLength', message: '上下文长度须为可精确保存的正整数。' };
    }
    if (!Number.isInteger(preset.timeoutSec) || preset.timeoutSec < 1 || preset.timeoutSec > 600) {
      return { key: 'timeoutSec', message: '超时须为 1–600 秒之间的整数。' };
    }
  }

  /** @returns {Map<string, number>} 一次遍历收集重名计数，校验全部预设时避免重复扫描。 */
  function apiPresetNameCounts() {
    const counts = new Map();
    for (const preset of apiDraft.presets) {
      const name = preset.name.trim();
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return counts;
  }

  /**
   * 在定位报错前先显示错误预设，后续页签处理使用正确编辑器中的字段。
   * @param {object} preset 有误的草稿项。
   * @param {string} key 有误字段的存档键。
   * @returns {HTMLElement} 可聚焦的编辑控件。
   */
  function apiIssueField(preset, key) {
    if (preset.id !== apiDraft.editingId) selectApiEditor(preset.id);
    if (key === 'tavernPresetName') {
      return settingsTavernPreset.value === API_PROFILE_CUSTOM ? settingsTavernCustom : settingsTavernPreset;
    }
    return apiEditorFields[key];
  }

  /** @returns {{apiPresets: object[], sceneBindings: object}} 完成校验且与弹窗草稿独立的快照。 */
  function readApiDraft() {
    commitEditorToDraft();
    const counts = apiPresetNameCounts();
    const apiPresets = [];
    for (const preset of apiDraft.presets) {
      const issue = apiPresetIssue(preset, counts);
      if (issue) failSettingsField(apiIssueField(preset, issue.key), issue.message);
      apiPresets.push(savedApiPreset(preset));
    }
    return { apiPresets, sceneBindings: { ...apiDraft.bindings } };
  }

  /**
   * 用当前草稿执行指定操作，旧令牌和不同编辑预设的结果一律丢弃。
   * @param {HTMLButtonElement} button 触发连接测试或拉取模型的按钮。
   * @returns {Promise<void>} 界面操作结束。
   */
  async function runApiEditorRequest(button) {
    const testing = button === settingsTestConnection;
    cancelApiEditorRequest();
    clearModalToast(settingsDialog);
    const preset = commitEditorToDraft();
    const issue = apiPresetIssue(preset, testing ? apiPresetNameCounts() : undefined, testing ? 'test' : 'models');
    if (issue) {
      showSettingsFieldError(apiIssueField(preset, issue.key), issue.message);
      return;
    }
    const request = {
      button, label: button.textContent, controller: new P.AbortController(), editingId: apiDraft.editingId,
    };
    apiEditorRequest = request;
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.textContent = testing ? '测试中…' : '拉取中…';
    const start = P.performance.now();
    const { signal } = request.controller;
    /** @returns {boolean} 只有当前弹窗对应的同一次请求可发布反馈。 */
    const isCurrent = () => apiEditorRequest === request && apiDraft.editingId === request.editingId && settingsDialog.open;
    try {
      if (testing) {
        setApiTestResult('pending', '测试中…');
        await requestWardrobeAI(savedApiPreset(preset), { userPrompt: '请只回复 OK', maxTokens: 16, temperature: 0, signal });
        if (isCurrent()) setApiTestResult('success', '连接成功 · ' + Math.round(P.performance.now() - start) + ' ms');
      } else {
        const models = await fetchWardrobeModels(savedApiPreset(preset), { signal });
        if (!isCurrent()) return;
        renderApiModelOptions(models);
        if (models.length) showModalToast(settingsDialog, '已获取 ' + models.length + ' 个模型。', 'success');
        else showModalToast(settingsDialog, '未获取到模型，可继续手动输入模型名称。', 'error');
      }
    } catch (error) {
      if (!isCurrent() || error.name === 'AbortError') return;
      // 请求层负责清除回显凭据，界面只展示消息，不记录原始异常与请求对象。
      if (testing) setApiTestResult('error', error.message);
      else showModalToast(settingsDialog, error.message, 'error');
    } finally {
      finishApiEditorRequest(request);
    }
  }

  /**
   * 编辑连接参数时使进行中的测试失效，模型输入本身不使已有建议失效。
   * @param {boolean} [resetModels] 地址、协议或认证改变时是否同时清空建议并中断拉取。
   * @returns {void}
   */
  function invalidateApiTest(resetModels = false) {
    if (resetModels || apiEditorRequest?.button === settingsTestConnection) cancelApiEditorRequest();
    if (resetModels) renderApiModelOptions();
    setApiTestResult();
  }

  /** 切换编辑预设之前保存旧项，避免顺序导致值写入新项。 */
  apiPresetSelect.addEventListener('change', () => {
    const id = apiPresetSelect.value;
    commitEditorToDraft();
    selectApiEditor(id);
  }, listenerOptions);
  /** 仅更改选衣场景草稿。 */
  selectPresetBinding.addEventListener('change', () => { apiDraft.bindings.selectPresetId = selectPresetBinding.value; }, listenerOptions);
  /** 仅更改视觉工坊场景草稿。 */
  visionPresetBinding.addEventListener('change', () => { apiDraft.bindings.visionPresetId = visionPresetBinding.value; }, listenerOptions);
  /** 原位更新三个选项的标签，避免失焦改名时重建用户正在点击的下拉框。 @returns {void} */
  apiEditorFields.name.addEventListener('change', () => {
    const preset = currentApiPreset();
    preset.name = apiEditorFields.name.value;
    const label = preset.name.trim() || '(未命名)';
    for (const field of [apiPresetSelect, selectPresetBinding, visionPresetBinding]) {
      for (const option of field.options) {
        if (option.value !== preset.id) continue;
        option.textContent = label;
        break;
      }
    }
  }, listenerOptions);

  /** 切回直连时为清空过的字段补齐默认值，并保留已填的地址和模型。 @returns {void} */
  settingsProtocol.addEventListener('change', () => {
    if (settingsProtocol.value === 'openai') {
      const defaults = createDefaultApiPreset();
      for (const key of ['baseUrl', 'model']) {
        const field = apiEditorFields[key];
        if (!field.value.trim()) field.value = defaults[key];
      }
    }
    currentApiPreset().protocol = settingsProtocol.value;
    syncSettingsProtocol();
    invalidateApiTest(true);
  }, listenerOptions);
  /** 为手动名称提供可编辑值，并清除旧连接的测试状态。 */
  settingsTavernPreset.addEventListener('change', () => {
    if (settingsTavernPreset.value !== API_PROFILE_CUSTOM) settingsTavernCustom.value = settingsTavernPreset.value;
    syncSettingsProtocol();
    invalidateApiTest();
  }, listenerOptions);

  /** 读取当前酒馆连接配置列表，旧名称保留为可编辑的输入。 */
  $('settingsReadTavernPresets').addEventListener('click', () => {
    const name = readApiProfileName().trim();
    apiProfileNames = [...new Set(readWardrobeConnectionProfiles().map(profile => profile.name))]
      .filter(entry => entry !== API_PROFILE_CUSTOM);
    renderApiProfileNames(name);
    if (!apiProfileNames.length) showModalToast(settingsDialog, '未读取到酒馆预设，请手动输入预设名称', 'error');
    else clearModalToast(settingsDialog);
  }, listenerOptions);

  /** 在当前表单临时显示或遮盖密钥。 */
  settingsToggleKey.addEventListener('click', () => setApiKeyVisibility(settingsKey.type === 'password'), listenerOptions);
  /** 滑块写入选中温度，表单输入时仍保留实际键入的值以便校验。 */
  settingsTempRange.addEventListener('input', () => {
    settingsTempNumber.value = settingsTempRange.value;
    invalidateApiTest();
  }, listenerOptions);
  /** 手动输入仅同步滑块显示，避免失焦时把无效温度自动夹回合法值。 */
  settingsTempNumber.addEventListener('input', () => {
    settingsTempRange.value = settingsTempNumber.value;
    invalidateApiTest();
  }, listenerOptions);
  for (const field of [apiEditorFields.baseUrl, settingsKey]) {
    /** 在下一次请求发出前清除旧连接的测试和模型反馈。 */
    field.addEventListener('input', () => invalidateApiTest(true), listenerOptions);
  }
  for (const field of [apiEditorFields.timeoutSec, apiEditorFields.maxTokens, settingsTavernCustom]) {
    /** 改变连接或测试参数后，测试结果须重新取得。 */
    field.addEventListener('input', () => invalidateApiTest(), listenerOptions);
  }
  /** 手动输入模型后清空下拉框选中项，以便再次选回原模型。 @returns {void} */
  apiEditorFields.model.addEventListener('input', () => {
    settingsModelList.value = '';
    invalidateApiTest();
  }, listenerOptions);
  /** 选择结果写入模型名称，保留原生下拉框的键盘选择状态。 @returns {void} */
  settingsModelList.addEventListener('change', () => {
    if (!settingsModelList.value) return;
    apiEditorFields.model.value = settingsModelList.value;
    invalidateApiTest();
  }, listenerOptions);
  /** 仅加入一项新草稿。 */
  $('settingsPresetNew').addEventListener('click', () => addApiPreset(false), listenerOptions);
  /** 复制现有预设到独立草稿。 */
  $('settingsPresetCopy').addEventListener('click', () => addApiPreset(true), listenerOptions);
  /** 复用现有名称字段编辑，列表和场景继续指向同一个预设 ID。 @returns {void} */
  $('settingsPresetRename').addEventListener('click', () => {
    apiEditorFields.name.focus();
    apiEditorFields.name.select();
  }, listenerOptions);
  /** 打开确认框时保留所有草稿，只有确认按钮会执行删除。 @returns {void} */
  apiPresetDelete.addEventListener('click', () => {
    const label = redactWardrobeApiMessage(apiEditorFields.name.value.trim() || '(未命名)', settingsKey.value);
    apiPresetDeletePrompt.textContent = '删除「' + label + '」？保存设置后生效。';
    openModal('modalApiPresetDelete');
  }, listenerOptions);
  $('settingsPresetDeleteConfirm').addEventListener('click', deleteApiPreset, listenerOptions);
  /** 将当前草稿设为两个场景的绑定，保存前只更新选择器。 */
  $('settingsApplyBoth').addEventListener('click', () => {
    const { id, name, apiKey } = commitEditorToDraft();
    apiDraft.bindings.selectPresetId = apiDraft.bindings.visionPresetId = id;
    renderPresetSelects();
    const label = redactWardrobeApiMessage(name.trim() || '(未命名)', apiKey);
    showModalToast(settingsDialog, '已将「' + label + '」同时应用到额外选衣与 AI 视觉工坊。', 'success');
  }, listenerOptions);
  /** 以当前草稿拉取完整模型列表。 */
  settingsFetchModels.addEventListener('click', () => { void runApiEditorRequest(settingsFetchModels); }, listenerOptions);
  /** 以当前草稿验证连接是否能返回文本。 */
  settingsTestConnection.addEventListener('click', () => { void runApiEditorRequest(settingsTestConnection); }, listenerOptions);

  const settingsForm = $('settingsForm');
  const settingsFabVisible = $('settingsPreviewFabVisible');
  const settingsFabRange = $('settingsFabRange');
  const settingsFabNumber = $('settingsFabNumber');
  const settingsFabImage = $('settingsFabImage');
  const settingsBlurR18 = $('settingsBlurR18');
  const settingsShowTags = $('settingsShowTags');
  const sendPosition = settingsForm.elements.namedItem('sendPosition');
  const sendContentType = settingsForm.elements.namedItem('sendContentType');
  const sendExtraApi = settingsForm.elements.namedItem('sendExtraApi');
  const sendHistory = $('sendHistory');
  const sendSelectionPrompt = $('sendSelectionPrompt');
  const jailbreakToggle = $('settingsJailbreakToggle');
  const jailbreakEditor = $('settingsJailbreakEditor');
  const jailbreakPrompt = $('settingsJailbreakPrompt');
  const HISTORY_DEPTH_INPUT = /^\d+$/;
  // 读写共用字段映射，顺序与页签中首次出现的位置一致。
  const roleTemplateFields = {
    userSingle: $('roleUserTemplatesSingle'), userWardrobe: $('roleUserTemplatesWardrobe'),
    charSingle: $('roleCharTemplatesSingle'), charWardrobe: $('roleCharTemplatesWardrobe'),
    imageSingle: $('roleImageTemplatesSingle'), imageWardrobe: $('roleImageTemplatesWardrobe'),
  };
  const presetPromptFields = {
    outfitDescription: $('presetOutfitDescription'), itemDescription: $('presetItemDescription'),
    mossDescription: $('presetMossDescription'), novelDescription: $('presetNovelDescription'),
  };
  const settingsPlaceholderFields = settingsForm.querySelectorAll(
    '#paneWardrobePresets :is(input, select, textarea)',
  );
  const fabImage = $('fabImage');
  const fabHanger = fabBall.querySelector('svg');
  let fabImageDraft;
  let fabImagePreviewUrl;
  const storyTagRows = $('storyTagRows');
  const storyTagRowTemplate = $('storyTagRowTemplate');
  const addStoryTag = $('addStoryTag');

  /**
   * 创建一行标签草稿，重绘和手动新增使用相同的行结构。
   * @param {{start: string, end: string}} [tag] 已保存的一对标签。
   * @returns {HTMLInputElement} 行首控件，手动新增时用于聚焦。
   */
  const appendStoryTag = ({ start = '', end = '' } = {}) => {
    const row = storyTagRowTemplate.content.cloneNode(true);
    const [startField, endField] = row.querySelectorAll('input');
    startField.value = start;
    endField.value = end;
    storyTagRows.append(row);
    return startField;
  };

  /** 追加空白标签行并聚焦，便于继续用键盘填写。 @returns {void} */
  addStoryTag.addEventListener('click', () => {
    appendStoryTag().focus();
  }, listenerOptions);

  /**
   * 删除点中的标签行，保留其它输入，并把键盘焦点交给相邻行的删除按钮或添加按钮。
   * @param {MouseEvent} event 标签列表内的点击事件。
   * @returns {void}
   */
  storyTagRows.addEventListener('click', event => {
    const button = event.target.closest('[data-remove-story-tag]');
    if (!button) return;
    const row = button.closest('.story-tag-row');
    const neighbor = row.nextElementSibling ?? row.previousElementSibling;
    const nextFocus = neighbor?.querySelector('[data-remove-story-tag]') ?? addStoryTag;
    row.remove();
    nextFocus.focus();
  }, listenerOptions);

  /**
   * 保持破限词编辑器的可见状态和按钮提示同步，收起时保留当次草稿。
   * @param {boolean} expanded 是否展开编辑器。
   * @returns {void}
   */
  const setJailbreakExpanded = expanded => {
    jailbreakToggle.setAttribute('aria-expanded', String(expanded));
    jailbreakEditor.hidden = !expanded;
  };

  /** 切换就地编辑器，焦点留在按钮供键盘用户继续操作。 @returns {void} */
  jailbreakToggle.addEventListener('click', () => setJailbreakExpanded(jailbreakEditor.hidden), listenerOptions);

  /**
   * 让已保存设置和实时预览写入同一悬浮球，避免视觉状态与草稿开关脱节。
   * @param {{visible: boolean, size: number}} appearance 悬浮球的可见性和像素尺寸。
   * @returns {void}
   */
  const applyFabAppearance = ({ visible, size }) => {
    fabWrap.hidden = !visible;
    fabWrap.style.setProperty('--fab-size', `${size}px`);
  };

  /**
   * 结束置顶并恢复已保存尺寸，保留仍由弹窗草稿决定的显隐状态。
   * @returns {void}
   */
  const hideFabSizePreview = () => {
    if (fabWrap.hasAttribute('popover')) {
      fabWrap.hidePopover();
      fabWrap.removeAttribute('popover');
      fabWrap.inert = false;
      fabWrap.style.removeProperty('--fab-preview-left');
      fabWrap.style.removeProperty('--fab-preview-top');
    }
    applyFabAppearance({ visible: !fabWrap.hidden, size: settings.privacy.fabSize });
  };

  /**
   * 以最近一次合法尺寸预览草稿。隐藏时撤下置顶层，数字框的非法文本仍可提交校验。
   * @returns {void}
   */
  const previewFabSize = () => {
    const size = settingsFabRange.valueAsNumber;
    const visible = settingsFabVisible.classList.contains('on');
    settingsFabRange.setAttribute('aria-valuetext', `${size} 像素`);
    if (!visible) {
      hideFabSizePreview();
    } else if (!fabWrap.hasAttribute('popover')) {
      // 先恢复常规坐标再置顶，首次显示原先隐藏的球也能量到位置。
      applyFabAppearance({ visible, size: settings.privacy.fabSize });
      const { left, top } = fabWrap.getBoundingClientRect();
      fabWrap.style.setProperty('--fab-preview-left', `${left}px`);
      fabWrap.style.setProperty('--fab-preview-top', `${top}px`);
      setFabMenu(false);
      fabWrap.inert = true;
      fabWrap.setAttribute('popover', 'manual');
      fabWrap.showPopover();
    }
    applyFabAppearance({ visible, size });
  };

  /** 使用滑块修正数字框后再预览，使两种输入方式显示同一尺寸。 @returns {void} */
  settingsFabRange.addEventListener('input', () => {
    settingsFabNumber.value = settingsFabRange.value;
    previewFabSize();
  }, listenerOptions);

  /**
   * 检查数字框原值，额外拒绝浏览器步进容差可能放过的小数。
   * @returns {boolean} 当前尺寸是否为允许范围内的整数。
   */
  const isValidFabSizeDraft = () => settingsFabNumber.validity.valid && Number.isInteger(settingsFabNumber.valueAsNumber);

  /**
   * 允许键盘输入过程中暂时为空或超出范围，避免抢改正在输入的数字。
   * @returns {void}
   */
  settingsFabNumber.addEventListener('input', () => {
    if (!isValidFabSizeDraft()) return;
    settingsFabRange.value = settingsFabNumber.value;
    previewFabSize();
  }, listenerOptions);

  /**
   * 在同一个悬浮球内切换自定义图片和默认图标，保留状态点与按钮行为。
   * @param {string} address 图片预览或已保存图片的地址，空值显示衣架。
   * @returns {void}
   */
  const renderFabImage = address => {
    if (address) fabImage.src = address;
    else fabImage.removeAttribute('src');
    fabImage.hidden = !address;
    fabHanger.toggleAttribute('hidden', Boolean(address));
  };

  /**
   * 释放当前选图的临时地址，关闭设置或更换图片时无需继续保留旧文件。
   * @returns {void}
   */
  const clearFabImagePreview = () => {
    if (fabImagePreviewUrl) P.URL.revokeObjectURL(fabImagePreviewUrl);
    fabImagePreviewUrl = undefined;
  };

  /**
   * 预览默认衣架，将清除操作暂存到用户保存为止。
   * @returns {void}
   */
  const resetFabImage = () => {
    if (wardrobeOperationDialog) return;
    settingsFabImage.value = '';
    fabImageDraft = null;
    renderFabImage('');
    clearFabImagePreview();
    clearModalToast(settingsDialog);
    previewFabSize();
  };

  /**
   * 暂存本地文件，并复用悬浮球尺寸的置顶效果显示即时预览。
   * @returns {void}
   */
  settingsFabImage.addEventListener('change', () => {
    const file = settingsFabImage.files[0];
    if (!file || wardrobeOperationDialog) return;
    if (!file.type.startsWith('image/')) {
      settingsFabImage.value = '';
      showModalError(settingsDialog, '请选择图片文件。', settingsFabImage);
      return;
    }
    clearModalToast(settingsDialog);
    clearFabImagePreview();
    fabImageDraft = file;
    fabImagePreviewUrl = P.URL.createObjectURL(file);
    renderFabImage(fabImagePreviewUrl);
    previewFabSize();
  }, listenerOptions);

  /**
   * 已保存文件无法读取时恢复衣架，悬浮菜单仍可使用。
   * @returns {void}
   */
  fabImage.addEventListener('error', () => renderFabImage(''), listenerOptions);

  /**
   * 即时预览隐私设置，取消时可恢复到存档中的状态。
   * @param {boolean} blurR18 是否模糊 R-18 缩略图。
   * @param {boolean} showTags 是否显示服饰标签。
   * @returns {void}
   */
  const applyDisplay = (blurR18, showTags) => {
    gwrap.classList.toggle('blur-r18', blurR18);
    gwrap.classList.toggle('hide-tags', !showTags);
  };

  /**
   * 将已保存的隐私设置应用到界面，并清理本次选图和预览，避免再次保存时重复上传。
   * @param {object} privacy 已保存的隐私和显示设置。
   * @returns {void}
   */
  const applySavedPrivacyAppearance = privacy => {
    hideFabSizePreview();
    applyFabAppearance({ visible: privacy.fabVisible, size: privacy.fabSize });
    applyDisplay(privacy.blurR18, privacy.showTags);
    settingsFabImage.value = '';
    fabImageDraft = undefined;
    renderFabImage(privacy.fabImage ? imageUrl(privacy.fabImage) : '');
    clearFabImagePreview();
  };

  /**
   * 将当前隐私草稿预览到画廊，提交前只改展示类名。
   * @returns {void}
   */
  const previewPrivacyDisplay = () => {
    applyDisplay(settingsBlurR18.classList.contains('on'), settingsShowTags.classList.contains('on'));
  };

  /**
   * 切换设置一级页签，在离开隐私面板时结束置顶预览。
   * @param {HTMLButtonElement} tab 要显示的页签。
   * @returns {void}
   */
  const switchSettingsPane = tab => {
    if (tab.dataset.pane !== 'panePrivacyDisplay') hideFabSizePreview();
    switchPane(tab, SETTINGS_TABS, '.s-tab');
  };

  /**
   * 将衣柜预设占位控件恢复到模板初始值，避免重置整张表单时清空动态设置。
   * @returns {void}
   */
  const resetSettingsPlaceholders = () => {
    for (const field of settingsPlaceholderFields) {
      if (field.matches('select')) {
        const selected = Array.from(field.options).findIndex(option => option.defaultSelected);
        field.selectedIndex = Math.max(0, selected);
      } else if (field.type === 'checkbox') {
        field.checked = field.defaultChecked;
      } else {
        field.value = field.defaultValue;
      }
    }
  };

  /**
   * 从已保存设置重建弹窗及页面外观，丢弃本次打开期间的草稿与预览。
   * @returns {void}
   */
  function applySettings() {
    const { send, storyTags, roleTemplates, presetPrompts, privacy } = settings;
    sendPosition.value = send.position;
    sendContentType.value = send.contentType;
    sendExtraApi.value = send.extraApiMode;
    // 极大的已存整数也按十进制回填，保持与输入框的数字格式一致。
    sendHistory.value = BigInt(send.historyDepth).toString();
    sendSelectionPrompt.value = send.selectionPrompt;
    jailbreakPrompt.value = send.jailbreakPrompt;
    setJailbreakExpanded(false);

    storyTagRows.replaceChildren();
    for (const tag of storyTags) appendStoryTag(tag);
    if (!storyTags.length) appendStoryTag();
    for (const [key, field] of Object.entries(roleTemplateFields)) field.value = roleTemplates[key];
    for (const [key, field] of Object.entries(presetPromptFields)) field.value = presetPrompts[key];

    setSettingSwitch(settingsFabVisible, privacy.fabVisible);
    setSettingSwitch(settingsBlurR18, privacy.blurR18);
    setSettingSwitch(settingsShowTags, privacy.showTags);
    settingsFabNumber.value = settingsFabRange.value = String(privacy.fabSize);
    settingsFabRange.setAttribute('aria-valuetext', `${privacy.fabSize} 像素`);
    applySavedPrivacyAppearance(privacy);
    resetApiDraft();
    resetSettingsPlaceholders();
    switchPane(settingsForm.querySelector('.role-description-tab'), ROLE_DESCRIPTION_TABS, '.role-description-tab');
    switchPane(settingsForm.querySelector('.preset-description-tab'), PRESET_DESCRIPTION_TABS, '.preset-description-tab');
    const firstTab = settingsForm.querySelector('.s-tab');
    switchPane(firstTab, SETTINGS_TABS, '.s-tab');
    firstTab.parentElement.scrollLeft = 0;
    $(firstTab.dataset.pane).scrollTop = 0;
  }

  /**
   * 停止收集并携带出错控件，保存流程随后将它所在的页签显示出来。
   * @param {HTMLElement} field 需要修正的控件。
   * @param {string} message 用户可以据此修正的错误。
   * @throws {Error} 附有出错控件的校验错误。
   * @returns {never}
   */
  const failSettingsField = (field, message) => {
    throw Object.assign(new Error(message), { field });
  };

  /**
   * 检查模板文本是否有内容，保留用户指定的排版空白。
   * @param {Record<string, HTMLTextAreaElement>} fields 按界面顺序排列的模板控件。
   * @param {string} message 第一处空模板的提示。
   * @returns {Record<string, string>} 以设置字段名索引的原始文本。
   */
  const collectSettingsTexts = (fields, message) => {
    const values = {};
    for (const [key, field] of Object.entries(fields)) {
      if (!field.value.trim()) failSettingsField(field, message);
      values[key] = field.value;
    }
    return values;
  };

  /**
   * 从前到后读取标签，忽略空行并让半填行定位到缺失的一端。
   * @returns {{start: string, end: string}[]} 待保存的标签对。
   */
  const collectStoryTags = () => {
    const tags = [];
    for (const row of storyTagRows.children) {
      const [startField, endField] = row.querySelectorAll('input');
      const start = startField.value.trim();
      const end = endField.value.trim();
      if (!start && !end) continue;
      if (!start || !end) failSettingsField(start ? endField : startField, '请成对填写起始与结束标签');
      tags.push({ start, end });
    }
    return tags;
  };

  /**
   * 校验发送内容并按稳定键组成设置，防止楼层数被浏览器改写或转换时舍入。
   * @returns {object} 待保存的发送内容设置。
   */
  const collectSendSettings = () => {
    const historyDepth = Number(sendHistory.value);
    // 先校验原格式，再比较转换后的整数，允许前导零但拒绝精度丢失。
    if (!HISTORY_DEPTH_INPUT.test(sendHistory.value) || !Number.isInteger(historyDepth)
      || BigInt(historyDepth) !== BigInt(sendHistory.value)) {
      failSettingsField(sendHistory, '请输入有效的非负整数楼层数。');
    }
    if (!sendSelectionPrompt.value.trim()) failSettingsField(sendSelectionPrompt, '请输入额外 API 选衣提示词。');
    return {
      position: sendPosition.value, contentType: sendContentType.value, jailbreakPrompt: jailbreakPrompt.value,
      extraApiMode: sendExtraApi.value, historyDepth, selectionPrompt: sendSelectionPrompt.value,
    };
  };

  /**
   * 验证隐私设置，确保关闭插件时至少保留悬浮球入口。
   * @returns {object} 待保存的隐私设置，图片先保留已保存的引用。
   */
  const collectPrivacySettings = () => {
    const fabVisible = settingsFabVisible.classList.contains('on');
    if (!pluginEnabled && !fabVisible) {
      failSettingsField(settingsFabVisible, '插件当前处于关闭状态，隐藏悬浮球后将无法重新打开衣柜，请先开启插件。');
    }
    if (!isValidFabSizeDraft()) failSettingsField(settingsFabNumber, '请输入 32–96 之间的整数像素。');
    return {
      fabVisible, fabSize: settingsFabNumber.valueAsNumber, fabImage: settings.privacy.fabImage,
      blurR18: settingsBlurR18.classList.contains('on'), showTags: settingsShowTags.classList.contains('on'),
    };
  };

  /**
   * 按主子页签顺序收集整份设置，在上传图片之前报告首个错误。
   * @returns {object} 已完成表单校验、尚未写入存档的设置。
   */
  const collectSettingsDraft = () => ({
    ...readApiDraft(),
    send: collectSendSettings(),
    storyTags: collectStoryTags(),
    roleTemplates: collectSettingsTexts(roleTemplateFields, '请输入角色描述模板。'),
    presetPrompts: collectSettingsTexts(presetPromptFields, '请输入预设描述 Prompt。'),
    privacy: collectPrivacySettings(),
    extraTopLevel: settings.extraTopLevel,
  });

  /**
   * 显示错误所在的设置面板和子页签，再将焦点和提示交给现有弹窗组件。
   * @param {HTMLElement} field 出错控件。
   * @param {string} message 错误提示。
   * @returns {void}
   */
  const showSettingsFieldError = (field, message) => {
    const pane = field.closest('.settings-pane');
    switchSettingsPane(settingsForm.querySelector(`.s-tab[data-pane="${pane.id}"]`));
    const group = field.closest('.cfg-group[id]');
    if (group) {
      const subtab = pane.querySelector(`.settings-subtabs [data-pane="${group.id}"]`);
      if (subtab?.matches('.role-description-tab')) switchPane(subtab, ROLE_DESCRIPTION_TABS, '.role-description-tab');
      else if (subtab) switchPane(subtab, PRESET_DESCRIPTION_TABS, '.preset-description-tab');
    }
    const details = field.closest('details');
    if (details) details.open = true;
    showModalError(settingsDialog, message, field);
  };

  /**
   * 校验和上传成功后提交快照，API 预设页保留当前编辑状态以便继续配置或测试。
   * @returns {Promise<void>} 本次设置保存流程结束。
   */
  const saveSettings = async () => {
    if (wardrobeOperationDialog) return;
    let next;
    try {
      next = collectSettingsDraft();
    } catch (error) {
      if (!error.field) throw error;
      showSettingsFieldError(error.field, error.message);
      return;
    }
    const imageDraft = fabImageDraft;
    const finishOperation = imageDraft ? beginWardrobeOperation(settingsDialog, '正在上传图标…') : undefined;
    let uploaded = '';
    try {
      const oldImage = settings.privacy.fabImage;
      if (imageDraft) {
        try {
          uploaded = await storeImageToServer('衣柜插件设置', 'fab-icon', imageDraft);
        } catch (error) {
          console.warn('[甄心甄意·衣柜] 悬浮球图片保存失败', error);
          if (!listeners.signal.aborted) showModalError(settingsDialog, '悬浮球图片保存失败，请重试。');
          return;
        }
      }
      if (imageDraft !== undefined) next.privacy.fabImage = uploaded;
      const retiredImages = oldImage && oldImage !== next.privacy.fabImage ? [oldImage] : [];
      if (!persistState(settingsDialog, { nextSettings: next, retiredImages })) return;
      settings = next;
      uploaded = '';
    } finally {
      if (uploaded) void deleteServerImage(uploaded);
      finishOperation?.();
    }
    if (apiPane.hidden) {
      closeModal(settingsDialog);
      return;
    }
    // 保留当前预设和已拉取的模型，只结束已提交的外观预览。
    applySavedPrivacyAppearance(settings.privacy);
    showModalToast(settingsDialog, '设置已保存。', 'success');
  };

  const categoryTablist = $('categoryTabs');
  const categoryButtons = Array.from(categoryTablist.children);
  const categoryManagerButton = $('openCategoryManager');
  const categoryManagerList = $('categoryManagerList');
  const categoryManagerRow = $('categoryManagerRow');
  const categoryManagerEmpty = $('categoryManagerEmpty');
  const categorySelectAll = $('categorySelectAll');
  const categoryDeleteSelected = $('categoryDeleteSelected');
  const categoryDeleteLabel = categoryDeleteSelected.querySelector('span');
  const categoryAddForm = $('categoryAddForm');
  const categoryAddName = $('categoryAddName');
  let activeCategoryTab = CATEGORY_TABS[0];

  /**
   * 同步选中的 Tab、面板和右侧管理按钮，切换时清除原分类筛选。
   * @param {number} index 要显示的 Tab 下标。
   * @returns {void}
   */
  const selectCategoryTab = index => {
    if (activeCategoryTab === CATEGORY_TABS[index]) return;
    activeCategoryTab = CATEGORY_TABS[index];
    categoryButtons.forEach((button, buttonIndex) => {
      const selected = index === buttonIndex;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      $(button.getAttribute('aria-controls')).hidden = !selected;
    });
    const label = `管理${activeCategoryTab.label}`;
    categoryManagerButton.title = label;
    categoryManagerButton.setAttribute('aria-label', label);
    clearGalleryCategoryFilters();
  };

  /**
   * 响应指针和原生键盘激活，忽略 Tab 之间的空白区域。
   * @param {MouseEvent} event 分类导航内的点击。
   * @returns {void}
   */
  categoryTablist.addEventListener('click', event => {
    const button = event.target.closest('[role="tab"]');
    if (button) selectCategoryTab(categoryButtons.indexOf(button));
  }, listenerOptions);

  /**
   * 用方向键或首尾键切换分类，焦点随已选 Tab 移动。
   * @param {KeyboardEvent} event 分类导航内的按键。
   * @returns {void}
   */
  categoryTablist.addEventListener('keydown', event => {
    const current = categoryButtons.indexOf(event.target);
    const last = categoryButtons.length - 1;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = current === 0 ? last : current - 1; break;
      case 'ArrowRight': next = current === last ? 0 : current + 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    selectCategoryTab(next);
    categoryButtons[next].focus();
  }, listenerOptions);

  /**
   * 根据当前勾选数量同步全选、批量删除和空列表状态。
   * @returns {void}
   */
  const syncCategorySelection = () => {
    const count = categoryManagerList.querySelectorAll('.cat-mgr-check:checked').length;
    const total = categoryManagerList.childElementCount;
    categorySelectAll.checked = total > 0 && count === total;
    categorySelectAll.indeterminate = count > 0 && count < total;
    categorySelectAll.disabled = total === 0;
    categoryDeleteSelected.disabled = count === 0;
    categoryDeleteLabel.textContent = count ? `删除所选 (${count})` : '删除所选';
    categoryManagerEmpty.hidden = total > 0;
  };

  /**
   * 更新行内控件的读屏名称，改名后仍能按当前名称选中、取色和删除。
   * @param {HTMLLIElement} row 要标注的分类行。
   * @param {string} name 当前分类名称。
   * @returns {void}
   */
  const labelCategoryRow = (row, name) => {
    row.querySelector('.cat-mgr-color').setAttribute('aria-label', `修改 ${name} 的颜色`);
    row.querySelector('.cat-mgr-check').setAttribute('aria-label', `选择 ${name}`);
    row.querySelector('.cat-mgr-name').setAttribute('aria-label', `修改 ${name} 的名称`);
    row.querySelector('[data-category-delete]').setAttribute('aria-label', `删除 ${name}`);
  };

  /**
   * 创建独立的临时分类行，用原生表单控件保存本次打开时的草稿。
   * @param {string} name 分类名称。
   * @param {string} dot 色块的十六进制颜色。
   * @param {string} [count] 服饰分类对应的现有数量文本。
   * @returns {HTMLLIElement} 可添加到管理列表的行。
   */
  const createCategoryRow = (name, dot, count = '') => {
    const row = categoryManagerRow.content.firstElementChild.cloneNode(true);
    row.querySelector('.cat-mgr-color').value = dot;
    row.querySelector('.cat-mgr-name').defaultValue = name;
    row.querySelector('.cat-mgr-count').textContent = count;
    labelCategoryRow(row, name);
    return row;
  };

  /**
   * 从当前 Tab 的分类和件数填充弹窗，预览编辑独立于画廊及服饰存档。
   * @returns {void}
   */
  const openCategoryManager = () => {
    $('modalCatMgr-title').textContent = `${activeCategoryTab.label}管理`;
    const isClothing = activeCategoryTab.id === 'clothing';
    const entries = isClothing ? CATEGORIES : currentPartCategories();
    const countPrefix = isClothing ? 'galleryCategory' : 'galleryPart';
    categoryManagerList.replaceChildren(...entries.map(({ name, dot }, index) => (
      createCategoryRow(name, dot, `${$(`${countPrefix}${index}`).textContent} 件`)
    )));
    categoryAddForm.reset();
    syncCategorySelection();
    openModal('modalCatMgr');
  };

  /**
   * 提交行内改名；空名称恢复到最近的有效名称，避免列表出现无法识别的条目。
   * @param {HTMLInputElement} field 正在编辑的分类名称字段。
   * @returns {void}
   */
  const commitCategoryName = field => {
    field.value = field.value.trim() || field.defaultValue;
    field.defaultValue = field.value;
    labelCategoryRow(field.closest('li'), field.value);
  };

  /**
   * 在勾选变化时刷新批量操作，在名称编辑结束时更新该行。
   * @param {Event} event 管理行内控件的变更。
   * @returns {void}
   */
  categoryManagerList.addEventListener('change', event => {
    const field = event.target;
    if (field.matches('.cat-mgr-check')) syncCategorySelection();
    else if (field.matches('.cat-mgr-name')) commitCategoryName(field);
  }, listenerOptions);

  /**
   * 让回车提交改名并保留焦点，中文输入法确认候选字时继续编辑。
   * @param {KeyboardEvent} event 管理列表内的按键。
   * @returns {void}
   */
  categoryManagerList.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing || !event.target.matches('.cat-mgr-name')) return;
    event.preventDefault();
    commitCategoryName(event.target);
  }, listenerOptions);

  /**
   * 删除一条预览行，并把焦点移到相邻行或新增输入框。
   * @param {MouseEvent} event 管理列表内的点击。
   * @returns {void}
   */
  categoryManagerList.addEventListener('click', event => {
    const button = event.target.closest('[data-category-delete]');
    if (!button) return;
    const row = button.closest('li');
    const next = row.nextElementSibling ?? row.previousElementSibling;
    row.remove();
    syncCategorySelection();
    (next?.querySelector('[data-category-delete]') ?? categoryAddName).focus();
  }, listenerOptions);

  /**
   * 按全选框状态更新临时列表，不触发逐行变更事件。
   * @returns {void}
   */
  categorySelectAll.addEventListener('change', () => {
    for (const check of categoryManagerList.querySelectorAll('.cat-mgr-check')) check.checked = categorySelectAll.checked;
    syncCategorySelection();
  }, listenerOptions);

  /**
   * 一次移除已选中的预览行，更新选择状态前先移开即将禁用的按钮焦点。
   * @returns {void}
   */
  categoryDeleteSelected.addEventListener('click', () => {
    for (const check of categoryManagerList.querySelectorAll('.cat-mgr-check:checked')) check.closest('li').remove();
    const next = categoryManagerList.querySelector('.cat-mgr-check') ?? categoryAddName;
    next.focus();
    syncCategorySelection();
  }, listenerOptions);

  /**
   * 通过表单提交新增预览分类，允许键盘回车，避免用空白生成无名条目。
   * @param {SubmitEvent} event 新增分类表单提交。
   * @returns {void}
   */
  categoryAddForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = categoryAddName.value.trim();
    if (!name) {
      categoryAddName.value = '';
      categoryAddName.reportValidity();
      return;
    }
    const row = createCategoryRow(name, CATEGORIES[0].dot);
    categoryManagerList.append(row);
    categoryAddForm.reset();
    syncCategorySelection();
    row.querySelector('.cat-mgr-name').focus();
  }, listenerOptions);

  const batchIds = new Set();
  const batchCategory = $('batchCategory');
  const batchCategoryApply = $('batchCategoryApply');
  const batchUser = gwrapBar.querySelector('[data-ui="batch-owner-user"]');
  const batchChar = gwrapBar.querySelector('[data-ui="batch-owner-char"]');
  const batchFavorite = gwrapBar.querySelector('[data-ui="batch-fav"]');

  /**
   * 把选中的服饰状态反映到批量按钮，部分选中时保留混合状态。
   * @param {HTMLButtonElement} button 对应的归属或收藏按钮。
   * @param {number} active 已有此状态的件数。
   * @param {number} total 选中件数。
   * @returns {void}
   */
  const setBatchPressed = (button, active, total) => {
    button.disabled = total === 0;
    button.setAttribute('aria-pressed', active === 0 ? 'false' : active === total ? 'true' : 'mixed');
  };

  /**
   * 一次扫描选区，同时刷新数量和各批量动作，避免每个按钮反复遍历。
   * @returns {void}
   */
  const syncBatchControls = () => {
    let user = 0, char = 0, favorite = 0;
    for (const id of batchIds) {
      const item = visibleItems.get(id);
      if (item.equippedUser) user++;
      if (item.equippedChar) char++;
      if (item.fav) favorite++;
    }
    const total = batchIds.size;
    $('batchCount').textContent = String(total);
    $('btnBatchMove').disabled = batchCategory.disabled = total === 0;
    if (!total) batchCategory.value = '';
    syncBatchCategoryApply();
    setBatchPressed(batchUser, user, total);
    setBatchPressed(batchChar, char, total);
    setBatchPressed(batchFavorite, favorite, total);
  };

  /**
   * 选择框允许用方向键浏览，应用按钮只在已经选定分类时启用。
   * @returns {void}
   */
  const syncBatchCategoryApply = () => {
    batchCategoryApply.disabled = batchCategory.disabled || !batchCategory.value;
  };
  batchCategory.addEventListener('change', syncBatchCategoryApply, listenerOptions);

  /**
   * 提交所选分类并保留选区，失败时保留分类值供重试。
   * @param {SubmitEvent} event 分类表单的提交事件。
   * @returns {void}
   */
  $('batchCategoryForm').addEventListener('submit', event => {
    event.preventDefault();
    const category = batchCategory.value;
    if (!category || !batchIds.size) return;
    const patch = { category };
    const patches = [];
    for (const id of batchIds) {
      if (visibleItems.get(id).category !== category) patches.push([id, patch]);
    }
    if (patches.length) {
      if (!itemStore.updateItems(patches, { type: 'shortcut', ids: batchIds })) return;
      showPanelNotice(`已更新 ${patches.length} 件服饰的分类。`);
    }
    batchCategory.value = '';
    batchCategory.focus();
    syncBatchCategoryApply();
  }, listenerOptions);

  /**
   * 按当前筛选结果全选或清空，并同步卡片。
   * @param {boolean} selected 是否全选。
   * @returns {void}
   */
  const setBatchSelection = selected => {
    batchIds.clear();
    if (selected) for (const id of visibleItems.keys()) batchIds.add(id);
    for (const card of cardsById.values()) syncCardCheck(card);
    syncBatchControls();
  };

  /** 根据卡片记录的服饰 ID 同步勾选外观和按下状态。 */
  const syncCardCheck = card => {
    const checked = batchIds.has(card.dataset.id);
    card.classList.toggle('batch-checked', checked);
    card.querySelector('[data-ui="card-check"]').setAttribute('aria-pressed', String(checked));
  };

  /**
   * 切换服饰的勾选状态并同步其卡片。
   * @param {string} id 服饰 ID。
   * @returns {void}
   */
  const toggleBatchItem = id => {
    if (batchIds.has(id)) batchIds.delete(id);
    else batchIds.add(id);
    syncCardCheck(cardsById.get(id));
    syncBatchControls();
  };

  /** 仅在触发控件的直接容器内，通过原有选择器更新激活状态。 */
  const activateWithin = (el, selector = 'button') => {
    el.parentElement.querySelectorAll(selector).forEach(button => button.classList.toggle('on', button === el));
  };

  /**
   * 将存档分级同步到按钮外观及读屏选中状态。未识别的分级可由详情表单原样保留。
   * @param {HTMLElement} picker 分级控件容器。
   * @param {string|null} rating 要显示的分级。
   * @returns {void}
   */
  const setRatingPicker = (picker, rating) => {
    const option = ratingOption(rating);
    for (const button of picker.querySelectorAll('.rp-btn')) {
      const selected = button.dataset.rating === option;
      button.classList.toggle('on', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
  };

  /**
   * 将表单选项转换成存档值，未选中时交还原值。
   * @param {HTMLElement} picker 分级控件容器。
   * @param {string|null} [fallback] 详情加载的原分级。
   * @returns {string|null} 表单中的分级值。
   */
  const readRatingPicker = (picker, fallback = null) => {
    const selected = picker.querySelector('.on');
    return selected ? ratingFromOption(selected.dataset.rating) : fallback;
  };

  /** 根据工作区按钮同步画廊、搭配台和顶部切换状态。 */
  const switchWorkspace = button => {
    const isMatrix = button.dataset.ws === 'matrix';
    activateWithin(button, '.ws-tab');
    for (const tab of button.parentElement.children) tab.setAttribute('aria-pressed', String(tab === button));
    $('wsGallery').hidden = isMatrix;
    $('wsMatrix').hidden = !isMatrix;
  };

  /** 根据触发页签及对应配置切换内容区，保持其它页签组的状态。 */
  const switchPane = (el, tabs, selector) => {
    activateWithin(el, selector);
    for (const [id] of tabs) $(id).hidden = id !== el.dataset.pane;
    if (el.hasAttribute('aria-pressed')) {
      for (const button of el.parentElement.children) button.setAttribute('aria-pressed', String(button === el));
    }
  };

  /** 返回带类型前缀的随机 ID，供新服饰和独立槽位保存引用。 */
  const createId = prefix => prefix + P.crypto.getRandomValues(new Uint32Array(2)).join('-');

  /** 同步槽位卡片、已装备明细和套装描述，三处使用同一次槽位遍历的结果。 */
  const renderMatrixUI = () => {
    const slotCards = [], details = [], descriptions = [];
    let isDefaultLayout = SLOTS_BY_ID.size === DEFAULT_SLOTS.length;
    for (const slot of SLOTS_BY_ID.values()) {
      if (isDefaultLayout) {
        const [id, name] = DEFAULT_SLOTS[slotCards.length];
        isDefaultLayout = slot.id === id && slot.name === name;
      }
      // 已穿服饰使用完整索引，在单个衣柜里打开跨柜套装时仍可恢复其它衣柜的服饰。
      const it = ITEMS_BY_ID.get(slot.itemId);
      const id = escapeHTML(slot.id);
      const name = escapeHTML(slot.name);
      const code = `${String(slotCards.length + 1).padStart(2, '0')} · ${name}`;
      const title = it ? escapeHTML(it.title) : '';
      if (it) {
        details.push(cfgRowTpl(code, title, `<button class="btn sm ghost" data-ui="matrix-slot" data-slot-id="${id}" aria-label="更换 ${code} 的服饰">更换</button>`));
        if (!matrixDescriptionEdited) descriptions.push(`- ${slot.name}：${it.title}${it.desc ? `（${it.desc}）` : ''}`);
      }
      slotCards.push(`
        <div class="m-slot ${it ? 'active' : 'empty'}" data-ui="matrix-slot" data-slot-id="${id}">
          <div class="m-slot-top">
            <span>${code}</span>
            <button type="button" class="link" data-ui="matrix-name-slot" data-slot-id="${id}" aria-label="编辑槽位 ${code}">编辑</button>
          </div>
          <div class="m-slot-body">
            ${it ? `${itemThumbTpl(it)}
              <div class="m-slot-hover">
                <span class="btn sm solid">${icon('hanger', 12)}更换服饰</span>
                <button type="button" class="btn sm danger" data-ui="slot-quick-clear" data-slot-id="${id}">${icon('trash', 12)}卸下</button>
              </div>` : '<span class="dim">+ 选衣</span>'}
          </div>
          <button type="button" class="m-slot-foot" aria-label="${it ? '更换' : '选择'} ${code} 的服饰">${title || '空置'}</button>
        </div>`);
    }
    const activeCount = details.length;
    $('topMatrixCount').textContent = `${activeCount} 槽`;
    $('matrixHeadTitle').textContent = `全身 ${SLOTS_BY_ID.size} 槽位穿戴矩阵`;
    $('matrixActiveBadge').textContent = `${activeCount} / ${SLOTS_BY_ID.size} 槽位`;
    $('matrixSaveGallery').disabled = activeCount === 0;
    $('matrixDeleteCard').disabled = !matrixOutfitId;
    $('matrixDefaultSlots').disabled = isDefaultLayout;
    matrixGrid.innerHTML = slotCards.join('');
    $('matrixActiveList').innerHTML = activeCount
      ? details.join('')
      : '<div class="cfg-row"><small class="dim">未穿戴服饰</small></div>';
    if (!matrixDescriptionEdited) matrixDescription.value = descriptions.join('\n');
  };

  /** 恢复布局前检查会否清除自定义槽位或名称，有改动时先展示确认。 */
  const requestDefaultMatrixSlots = () => {
    for (const { id, name } of SLOTS_BY_ID.values()) {
      if (DEFAULT_SLOT_NAMES.get(id) !== name) {
        openModal('modalMatrixResetDefaults');
        return;
      }
    }
    restoreDefaultMatrixSlots();
  };

  /** 按原始顺序重建八个槽位。恢复布局时按固定 ID 继承服饰，新搭配使用空槽位。 */
  const setDefaultMatrixSlots = keepEquipped => {
    const slots = DEFAULT_SLOTS.map(([id, name]) => ({
      id, name, itemId: keepEquipped ? (SLOTS_BY_ID.get(id)?.itemId ?? null) : null,
    }));
    SLOTS_BY_ID.clear();
    for (const slot of slots) SLOTS_BY_ID.set(slot.id, slot);
  };

  /** 恢复当前搭配的默认布局，并将焦点交给添加槽位入口。 */
  const restoreDefaultMatrixSlots = () => {
    setDefaultMatrixSlots(true);
    renderMatrixUI();
    $('matrixAddSlot').focus();
  };

  /** 读取字段的 HTML 默认值，供新建搭配和检测草稿共用。 */
  const matrixFieldDefault = field => {
    if (field instanceof P.HTMLSelectElement) return (field.querySelector('option[selected]') ?? field.options[0]).value;
    return field.type === 'checkbox' ? field.defaultChecked : field.defaultValue;
  };

  /** @returns {boolean} 当前套装与已存数据或空白默认布局是否有差异。 */
  const hasMatrixDraft = () => {
    const saved = ITEMS_BY_ID.get(matrixOutfitId);
    if (saved) return hasSavedMatrixChanges(saved);
    if (readRatingPicker($('matrixRatingPicker')) !== DEFAULT_FORM_RATING) return true;
    for (const { id, name, itemId } of SLOTS_BY_ID.values()) {
      if (itemId || DEFAULT_SLOT_NAMES.get(id) !== name) return true;
    }
    for (const field of matrixDraftFields) {
      const value = field.type === 'checkbox' ? field.checked : field.value;
      if (value !== matrixFieldDefault(field)) return true;
    }
    return false;
  };

  /** 读取服饰引用，已从衣柜删除的服饰在搭配里按空槽处理。 */
  const resolveMatrixItemId = id => ITEMS_BY_ID.has(id) ? id : null;

  /** 用界面默认值补齐工坊设置，恢复和比较保存记录时采用同一口径。 */
  const resolveMatrixWorkshop = workshop => ({
    style: matrixFieldDefault($('matrixAIStyle')), instruction: '', includeImages: true, ...workshop,
  });

  /**
   * 对照保存记录检查属性、工坊和槽位，跳过由穿戴内容计算的自动描述。
   * @param {object} item 已保存的套装卡。
   * @returns {boolean} 表单或槽位是否有未保存的改动。
   */
  const hasSavedMatrixChanges = item => {
    const { slots, descriptionEdited, workshop } = getItemOutfit(item);
    if (matrixDescriptionEdited !== descriptionEdited || SLOTS_BY_ID.size !== slots.length) return true;
    for (const [key, value] of Object.entries(readMatrixProperties())) {
      if (key === 'desc' && !matrixDescriptionEdited) continue;
      const savedValue = key === 'frontUrl' ? itemImageUrl(item, '正面视图')
        : key === 'backUrl' ? itemImageUrl(item, '背面视图') : item[key];
      if (value !== savedValue) return true;
    }
    const savedWorkshop = resolveMatrixWorkshop(workshop);
    for (const [key, value] of Object.entries(readMatrixWorkshop())) {
      if (value !== savedWorkshop[key]) return true;
    }
    let index = 0;
    for (const slot of SLOTS_BY_ID.values()) {
      const savedSlot = slots[index++];
      if (slot.id !== savedSlot.id || slot.name !== savedSlot.name || slot.itemId !== resolveMatrixItemId(savedSlot.itemId)) return true;
    }
    return false;
  };

  /** @returns {void} 恢复空槽位和默认分级，让下次保存创建新卡片。 */
  const resetMatrixDraft = () => {
    setDefaultMatrixSlots(false);
    matrixOutfitId = undefined;
    matrixDescriptionEdited = false;
    for (const field of matrixDraftFields) {
      const value = matrixFieldDefault(field);
      if (field.type === 'checkbox') field.checked = value;
      else field.value = value;
    }
    resetWorkshopPreview('matrix');
    setRatingPicker($('matrixRatingPicker'), DEFAULT_FORM_RATING);
    switchPane(sh.querySelector('[data-pane="matrixPaneBasic"]'), MATRIX_TABS, '.insp-tab');
  };

  /** 新开一套搭配，并将焦点移到首个默认槽位以便直接选衣。 */
  const startMatrixDraft = () => {
    resetMatrixDraft();
    renderMatrixOutfitList();
    renderMatrixUI();
    focusMatrixSlot(DEFAULT_SLOTS[0][0]);
  };

  /** 按槽位 ID 恢复重绘后的焦点，新槽位也可直接用键盘选衣。 */
  const focusMatrixSlot = slotId => {
    matrixGrid.querySelector(`[data-slot-id="${P.CSS.escape(slotId)}"] .m-slot-foot`)?.focus();
  };

  /** 接收可选槽位 ID，打开新建或改名表单，只有追加槽位可以删除。 */
  const openMatrixSlotName = slotId => {
    const slot = SLOTS_BY_ID.get(slotId);
    const label = slot ? '修改槽位名称' : '添加槽位';
    matrixSlotNameForm.dataset.slotId = slotId ?? '';
    $('modalMatrixSlotName-title').textContent = label;
    $('matrixConfirmSlotName').textContent = slot ? '保存名称' : label;
    $('matrixRemoveSlot').hidden = !slot || DEFAULT_SLOT_NAMES.has(slotId);
    const input = $('matrixSlotName');
    input.value = slot?.name ?? '';
    openModal('modalMatrixSlotName');
    input.select();
  };

  /** 接收名称表单提交。新槽位使用独立 ID，同名槽位仍能分别操作。 */
  matrixSlotNameForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!pluginEnabled) return;
    const dialog = $('modalMatrixSlotName');
    const input = $('matrixSlotName');
    const name = input.value.trim();
    if (!name) {
      showModalError(dialog, '请输入槽位名称。', input);
      return;
    }
    const selectedId = matrixSlotNameForm.dataset.slotId;
    const id = selectedId || createId('ms-');
    if (selectedId) SLOTS_BY_ID.get(id).name = name;
    else SLOTS_BY_ID.set(id, { id, name, itemId: null });
    closeModal(dialog);
    renderMatrixUI();
    focusMatrixSlot(id);
  }, listenerOptions);

  /** 手动编辑后保留用户填写的描述，包括用户主动清空的情况。 */
  matrixDescription.addEventListener('input', () => { matrixDescriptionEdited = true; }, listenerOptions);

  /** 从当前衣柜范围生成套装列表，每行独立提供打开和删除入口。 */
  const renderMatrixOutfitList = () => {
    const rows = [];
    for (const item of scopedItems.values()) {
      const outfit = getItemOutfit(item);
      if (!outfit) continue;
      let count = 0;
      for (const slot of outfit.slots) if (ITEMS_BY_ID.has(slot.itemId)) count++;
      const title = escapeHTML(item.title);
      const outfitId = escapeHTML(item.id);
      rows.push(`<div class="matrix-outfit-row">
        ${navTpl(title, `${count} 件`, icon('layers', 13), { active: item.id === matrixOutfitId, outfitId })}
        <button type="button" class="icon-btn sm" data-ui="matrix-delete-outfit" data-id="${outfitId}" aria-label="删除套装 ${title}" title="删除套装">${icon('trash', 13)}</button>
      </div>`);
    }
    $('matrixOutfitList').innerHTML = rows.join('') || '<small class="dim">暂无套装</small>';
  };

  /**
   * 把保存的槽位和分级回填到独立草稿，保留原卡供保存时比较。
   * @param {object} item 要打开的套装卡。
   * @returns {void}
   */
  const openSavedOutfit = item => {
    if (matrixOutfitId !== item.id) {
      const outfit = getItemOutfit(item);
      const { slots, descriptionEdited } = outfit;
      const workshop = resolveMatrixWorkshop(outfit.workshop);
      matrixOutfitId = item.id;
      matrixDescriptionEdited = descriptionEdited;
      SLOTS_BY_ID.clear();
      for (const slot of slots) {
        SLOTS_BY_ID.set(slot.id, { ...slot, itemId: resolveMatrixItemId(slot.itemId) });
      }
      $('matrixTitle').value = item.title;
      setInspectorSelect($('matrixOwner'), item.owner);
      setInspectorSelect($('matrixCategory'), item.category);
      setRatingPicker($('matrixRatingPicker'), VALID_RATINGS.has(item.rating) ? item.rating : DEFAULT_FORM_RATING);
      $('matrixFront').value = itemImageUrl(item, '正面视图');
      $('matrixBack').value = itemImageUrl(item, '背面视图');
      matrixDescription.value = item.desc;
      resetWorkshopPreview('matrix');
      $('matrixAIDescription').value = workshop.description;
      $('matrixAIPrompt').value = workshop.prompt;
      $('matrixAIStyle').value = workshop.style;
      $('matrixAIInstruction').value = workshop.instruction;
      $('matrixAIIncludeImages').checked = workshop.includeImages;
      renderMatrixOutfitList();
      renderMatrixUI();
    }
    switchWorkspace($('matrixWorkspaceTab'));
    $('matrixHeadTitle').focus();
  };

  /** 普通衣柜首次直接保存，更新原卡或需要选定衣柜时打开保存表单。 */
  const openMatrixSave = () => {
    if (!validateMatrixBasics()) return;
    const existing = ITEMS_BY_ID.get(matrixOutfitId);
    const group = WARDROBE_GROUPS.get(wardrobeScope);
    if (!existing && !group) {
      saveMatrixOutfit(wardrobeScope);
      return;
    }
    const target = $('matrixSaveWardrobe');
    if (group) fillWardrobeOptions(target, group.wardrobeIds.map(id => WARDROBES.get(id)), '请选择衣柜');
    target.disabled = target.parentElement.hidden = !group;
    $('matrixSaveTitle').textContent = $('matrixTitle').value.trim();
    $('matrixUpdateCard').hidden = !existing;
    $('modalMatrixSave-title').textContent = existing ? '保存套装卡片' : '选择存放衣柜';
    $('matrixNewCard').textContent = existing ? '另存新卡片' : '保存';
    openModal('modalMatrixSave');
  };

  /** 检查套装名称和图片链接。失败时回到基础属性并定位字段，返回是否可继续保存。 */
  const validateMatrixBasics = () => {
    const title = $('matrixTitle');
    let invalidField, message;
    if (!title.value.trim()) {
      invalidField = title;
      message = '请输入套装名称。';
    } else {
      for (const id of ['matrixFront', 'matrixBack']) {
        const field = $(id);
        const url = field.value.trim();
        if (url && !isImageUrl(url)) {
          invalidField = field;
          message = '请输入完整的 HTTP 或 HTTPS 图片链接。';
          break;
        }
      }
    }
    if (!invalidField) return true;
    switchPane(sh.querySelector('[data-pane="matrixPaneBasic"]'), MATRIX_TABS, '.insp-tab');
    invalidField.focus();
    showPanelNotice(message);
    return false;
  };

  /** @returns {object} 当前套装基础字段，供保存和比较草稿共用。 */
  const readMatrixProperties = () => ({
    title: $('matrixTitle').value.trim(),
    owner: $('matrixOwner').value,
    category: $('matrixCategory').value,
    rating: readRatingPicker($('matrixRatingPicker')),
    desc: matrixDescription.value.trim(),
    frontUrl: $('matrixFront').value.trim(),
    backUrl: $('matrixBack').value.trim(),
  });

  /** 读取随套装保存的工坊配置和结果，供写入和判断未保存改动共用。 */
  const readMatrixWorkshop = () => ({
    style: $('matrixAIStyle').value,
    instruction: $('matrixAIInstruction').value,
    includeImages: $('matrixAIIncludeImages').checked,
    description: $('matrixAIDescription').value,
    prompt: $('matrixAIPrompt').value,
  });

  /**
   * 直接提交原卡更新或另存的套装，成功后立即重绘。
   * @param {string} wardrobeId 要保存到的衣柜。
   * @param {{existing?: object, dialog?: HTMLDialogElement|null}} [options] 原卡及发起保存的弹窗。
   * @returns {void}
   */
  const saveMatrixOutfit = (wardrobeId, { existing, dialog = null } = {}) => {
    const { frontUrl, backUrl, ...fields } = readMatrixProperties();
    const id = existing?.id ?? createId('WD-');
    const patch = {
      wardrobeId,
      ...fields,
      extra: {
        ...existing?.extra,
        frontUrl,
        backUrl,
        outfit: {
          slots: Array.from(SLOTS_BY_ID.values(), slot => ({ ...slot })),
          descriptionEdited: matrixDescriptionEdited,
          workshop: readMatrixWorkshop(),
        },
      },
    };
    const options = {
      dialog,
      /** 保证订阅重绘套装列表时使用刚提交的套装 ID。 */
      onCommit: () => {
        if (matrixOutfitId !== id) resetWorkshopPreview('matrix');
        activeItemId = matrixOutfitId = id;
      },
    };
    const submitted = existing
      ? itemStore.updateItem(id, patch, options)
      : itemStore.createItem({ ...createItem(id, wardrobeId), ...patch }, options);
    if (!submitted) return;
    if (dialog) closeModal(dialog);
    showPanelNotice(existing ? '已更新当前卡片。' : '已保存到单品画廊。');
  };

  /** 从表单读取更新或另存的目标，组合衣柜的另存必须选择一个成员。 */
  $('matrixSaveForm').addEventListener('submit', event => {
    event.preventDefault();
    if (!pluginEnabled) return;
    const existing = event.submitter?.value === 'update' ? ITEMS_BY_ID.get(matrixOutfitId) : undefined;
    const group = WARDROBE_GROUPS.get(wardrobeScope);
    const target = $('matrixSaveWardrobe');
    const wardrobeId = existing?.wardrobeId ?? (group ? target.value : wardrobeScope);
    if (!existing && group && !group.wardrobeIds.includes(wardrobeId)) {
      showModalError(matrixSaveDialog, '请选择存放新卡片的衣柜。', target);
      return;
    }
    saveMatrixOutfit(wardrobeId, { existing, dialog: matrixSaveDialog });
  }, listenerOptions);

  /** 将预览字段复制到剪贴板，失败时选中文字以便手动复制。 */
  const copyField = async field => {
    if (!field.value) return;
    try {
      await P.navigator.clipboard.writeText(field.value);
      if (panel.open) showPanelNotice('已复制。');
    } catch {
      if (!panel.open) return;
      field.focus();
      field.select();
      showPanelNotice('无法访问剪贴板，可手动复制选中的文字。');
    }
  };

  /** @returns {void} 渲染槽位可选服饰及分级，来源衣柜由槽位自己的控件决定。 */
  const renderSlotPickerGrid = () => {
    const currentItemId = SLOTS_BY_ID.get(currentSlotId)?.itemId;
    const q = $('pickerSearch').value.trim().toLowerCase();
    const wardrobeId = pickerWardrobe.value;
    const showWardrobe = WARDROBES.size > 1;
    const rows = [];
    for (const it of ITEMS_BY_ID.values()) {
      if (getItemOutfit(it)) continue; // 槽位选单件服饰，避免套装卡片互相引用。
      if (wardrobeId && it.wardrobeId !== wardrobeId) continue;
      // 双人通用的单品应同时出现在两种可穿戴归属下。
      if (pickerFilterOwner === 'user' && it.owner !== 'User' && it.owner !== 'both') continue;
      if (pickerFilterOwner === 'char' && it.owner !== 'Char' && it.owner !== 'both') continue;
      if (pickerFilterCat !== 'ALL' && it.category !== pickerFilterCat) continue;
      if (q && !`${it.title} ${it.category} ${it.tags.join(' ')}`.toLowerCase().includes(q)) continue;
      const isEq = currentItemId === it.id;
      const source = showWardrobe ? escapeHTML(WARDROBES.get(it.wardrobeId).name) : '';
      rows.push(`
        <button class="p-card ${isEq ? 'equipped' : ''}" data-ui="picker-select-item" data-item-id="${escapeHTML(it.id)}">
          <span class="p-thumb">
            ${itemThumbTpl(it)}
            ${isEq ? '<span class="p-badge">当前槽位已穿</span>' : ''}
          </span>
          <span class="p-meta">
            <b>${escapeHTML(it.title)}</b>
            ${showWardrobe ? `<span class="p-wardrobe" title="${source}">${source}</span>` : ''}
            <small><span>${escapeHTML(it.category)}</span><span class="mono">${escapeHTML(it.rating ?? NO_RATING_LABEL)}</span></small>
          </span>
        </button>`);
    }
    const results = $('slotPickerGrid');
    results.innerHTML = rows.join('')
      || '<div style="grid-column:1/-1;padding:36px;text-align:center;color:var(--z500)">没有找到匹配的服饰。</div>';
  };

  /** 按槽位 ID 打开选衣弹窗，沿用仍可用的衣柜筛选，默认展示所有衣柜。 */
  const openSlotPicker = slotId => {
    currentSlotId = slotId;
    const slot = SLOTS_BY_ID.get(slotId);
    if (!slot) return;
    $('slotPickerTitle').textContent = `从衣柜选择服饰 · ${slot.name}`;
    $('modalSlotPicker').querySelector('[data-ui="slot-unequip-current"]').hidden = !ITEMS_BY_ID.has(slot.itemId);
    const previousWardrobe = pickerWardrobe.value;
    fillWardrobeOptions(pickerWardrobe, WARDROBES.values(), '全部衣柜');
    pickerWardrobe.hidden = WARDROBES.size === 1;
    if (!pickerWardrobe.hidden && WARDROBES.has(previousWardrobe)) pickerWardrobe.value = previousWardrobe;
    openModal('modalSlotPicker');
    // 与主面板一样，候选卡片在原生对话框完成聚焦后再参与布局。
    renderSlotPickerGrid();
  };

  // 搜索与衣柜筛选共用候选渲染，切换衣柜时继续应用现有关键词和分类。
  $('pickerSearch').addEventListener('input', renderSlotPickerGrid, listenerOptions);
  pickerWardrobe.addEventListener('change', renderSlotPickerGrid, listenerOptions);

  const inspector = $('galleryInspector');
  const inspectorImages = [$('inspImgFront'), $('inspImgBack')];
  const inspectorLinks = new Map(Array.from(inspector.querySelectorAll('[data-image-link]'), field => [field.dataset.imageLink, field]));
  const inspectorFields = new Map([
    ['title', $('inspTitle')], ['owner', $('inspOwner')], ['category', $('inspCat')],
    ['wearSlot', $('inspWearSlot')], ['desc', $('inspDesc')],
  ]);
  const inspectorRating = $('inspRatingPicker');
  const inspectorFavorite = $('inspFavorite');
  const inspectorSections = inspector.querySelectorAll(':scope > :is(.insp-h, .insp-b, .insp-f)');
  const inspectorSave = inspector.querySelector('[data-ui="insp-save"]');
  const inspectorSaveButtons = [inspectorSave, sh.querySelector('[data-ui="insp-save-leave"]')];
  const inspectorWorkshopDefaults = createItemWorkshop();
  const inspectorWorkshopFields = Object.keys(inspectorWorkshopDefaults).map(key => [
    key, $(`inspAI${key[0].toUpperCase()}${key.slice(1)}`),
  ]);
  const INSPECTOR_IMAGE_EXTENSION = /\.(?:jpe?g|png|webp|gif)$/i;
  let inspectorDraft;
  let inspectorLeaveAction;

  /**
   * 显示一侧草稿预览或已保存图片，并同步该侧的换图与移除入口。
   * @param {HTMLImageElement} image 正面或背面的图片元素。
   * @param {object} item 当前单品。
   * @param {{file?: Blob, url: string}|undefined} preview 图片草稿，空地址代表显式移除。
   * @returns {void}
   */
  const renderInspectorImage = (image, item, preview) => {
    syncInspectorImageLinkName(inspectorLinks.get(image.id));
    const view = image.dataset.view;
    const address = preview ? preview.url : itemImageAddress(item, view);
    if (address) image.dataset.imageFallbackId = item.id;
    else delete image.dataset.imageFallbackId;
    image.src = address || placeholder(item.id, view);
    const button = image.closest('.slot-image').querySelector('.slot-upload');
    const action = address ? '更改图片' : '上传图片';
    button.querySelector('span').textContent = action;
    button.setAttribute('aria-label', `${action}（${view}）`);
    image.closest('.media-slot').querySelector('[data-ui="remove-inspector-image"]').disabled = !address;
  };

  /**
   * 让新建和详情共用放大预览，来源与占位信息由当前缩略图提供。
   * @param {HTMLImageElement} thumbnail 本次查看或编辑的缩略图。
   * @param {string} title 当前服饰标题，空标题显示为未命名服饰。
   * @returns {void}
   */
  const syncImageLightbox = (thumbnail, title) => {
    const view = thumbnail.dataset.view;
    title ||= '未命名服饰';
    $('lbTitle').textContent = `${title} · ${view}`;
    const image = $('lbImage');
    image.dataset.view = view;
    if (thumbnail.dataset.imageFallbackId) image.dataset.imageFallbackId = thumbnail.dataset.imageFallbackId;
    else delete image.dataset.imageFallbackId;
    image.alt = `${title}的${view}`;
    image.src = thumbnail.src;
  };

  /**
   * 释放草稿独占的本地预览地址。
   * @returns {void}
   */
  const clearInspectorImagePreviews = () => {
    if (!inspectorDraft) return;
    for (const { file, url } of inspectorDraft.images.values()) if (file) P.URL.revokeObjectURL(url);
    inspectorDraft.images.clear();
  };

  /** 放弃当前草稿后解除它与表单的关联，防止旧图片异步回填到下一件单品。 */
  const clearInspectorDraft = () => {
    clearInspectorImagePreviews();
    inspectorDraft = undefined;
    for (const image of inspectorImages) delete image.dataset.imageFallbackId;
  };

  /**
   * 为已存的归属或部位值提供临时选项，保存其他字段时保持原值。
   * @param {HTMLSelectElement} select 待回填控件。
   * @param {string} value 已保存或正在编辑的键。
   * @returns {void}
   */
  const setInspectorSelect = (select, value) => {
    select.querySelector('[data-imported-option]')?.remove();
    select.value = value;
    if (select.selectedIndex >= 0) return;
    const label = select.id === 'inspWearSlot' ? wearSlotLabel(value)
      : ITEM_OWNER_LABELS.get(value) ?? value;
    const option = new P.Option(label || '未指定', value, false, true);
    option.dataset.importedOption = '';
    select.add(option);
  };

  /** @returns {object} 可编辑字段的快照，分级「无」以 null 参与保存和差异比较。 */
  const readInspectorFields = () => {
    const fields = Object.fromEntries(Array.from(inspectorFields, ([key, field]) => [key, field.value]));
    fields.rating = readRatingPicker(inspectorRating, inspectorDraft.item.rating);
    const { normalizedTags, normalizedChars } = inspectorDraft;
    const pendingTag = inspectorTagEditor.readPending();
    fields.tags = pendingTag ? normalizeItemTags([...normalizedTags, pendingTag]) : normalizedTags;
    fields.workshop = { ...inspectorDraft.item.workshop };
    for (const [key, field] of inspectorWorkshopFields) {
      fields.workshop[key] = field.type === 'checkbox' ? field.checked : field.value;
    }
    fields.wbEnabled = inspectorDraft.world.wbEnabled;
    fields.boundWorldbook = $('inspWorldbook').value;
    const pendingChar = charTagEditor.readPending();
    fields.boundChars = pendingChar && !normalizedChars.includes(pendingChar) ? [...normalizedChars, pendingChar] : normalizedChars;
    return fields;
  };

  /**
   * 从表单取出改动的已知字段，保留底层对象中未编辑的原值与附加字段。
   * @returns {object} 可合并到当前单品的属性。
   */
  const readInspectorPatch = () => diffItemDraft(inspectorDraft.baseline, readInspectorFields());

  /** 返回是否有待确认的改动，输入框里的原有保存路径和暂时清空的值不计入草稿。 */
  const hasInspectorChanges = () => Boolean(inspectorDraft && (inspectorDraft.isNew || inspectorDraft.images.size
    || inspectorDraft.imageReads.size || [...inspectorLinks.values()].some(field => {
      const value = field.value.trim();
      return value && value !== currentInspectorLink(field);
    })
    || Object.keys(readInspectorPatch()).length));

  /** 用真实草稿状态更新详情标题旁的未保存提示。 */
  const syncInspectorDirty = () => {
    const dirty = hasInspectorChanges();
    const status = $('inspUnsaved');
    for (const button of inspectorSaveButtons) button.disabled = Boolean(wardrobeOperationDialog || inspectorDraft?.imageReads.size);
    status.className = dirty ? 'unsaved-dot' : 'dim';
    const label = dirty ? '有未保存修改' : '已保存';
    if (status.textContent !== label) status.textContent = label;
  };

  /** 只在标签或人物列表实际改变时重建数组，其他输入可复用上次的比较值。 */
  const syncInspectorCollections = () => {
    inspectorDraft.normalizedTags = normalizeItemTags(inspectorDraft.tags);
    inspectorDraft.normalizedChars = [...new Set(inspectorDraft.world.boundChars.filter(Boolean))];
    syncInspectorDirty();
  };

  /** 回显绑定开关，禁用选择框时保留草稿中的世界书。 */
  const syncWbUI = enabled => {
    const button = $('inspWbSw');
    setSettingSwitch(button, enabled);
    $('inspWorldbook').disabled = !enabled;
    $('wbSelectField').style.opacity = enabled ? '1' : '.55';
    $('wbStateHint').textContent = enabled ? '绑定已开启' : '绑定已关闭';
  };

  /** 切换草稿中的世界书绑定开关，并保留已选世界书。 */
  const toggleInspectorWorldbook = () => {
    const world = inspectorDraft.world;
    world.wbEnabled = !world.wbEnabled;
    syncWbUI(world.wbEnabled);
    syncInspectorDirty();
  };

  /** 按服饰的收藏状态更新详情中的按钮。 */
  const setInspectorFavorite = value => {
    inspectorFavorite.classList.toggle('fav', value);
    inspectorFavorite.setAttribute('aria-pressed', String(value));
  };

  /**
   * 打开或恢复单品草稿，保留原文格式。徽标只改显示前缀，库存和搭配引用使用原 ID。
   * @param {object} item 要回填的单品。
   * @param {boolean} [isNew] 是否为未保存的新单品。
   * @returns {void}
   */
  const renderInspectorDraft = (item, isNew = false) => {
    clearInspectorDraft();
    inspectorDraft = {
      item, isNew, images: new Map(), imageReads: new Map(), tags: item.tags.slice(),
      normalizedTags: normalizeItemTags(item.tags), normalizedChars: [...new Set(item.boundChars.filter(Boolean))],
      world: { wbEnabled: item.wbEnabled, boundChars: item.boundChars.slice() },
    };
    inspector.hidden = false;
    $('inspEmpty').hidden = true;
    for (const section of inspectorSections) section.hidden = false;
    $('inspId').textContent = item.id.replace(/^TW-/, '');
    inspectorFavorite.disabled = isNew;
    $('inspTitle').removeAttribute('aria-invalid');
    for (const [key, field] of inspectorFields) {
      if (field.matches('select')) setInspectorSelect(field, item[key]);
      else field.value = item[key];
    }
    const outfit = getItemOutfit(item);
    $('inspEditOutfit').hidden = !outfit;
    $('inspItemActions').hidden = Boolean(outfit);
    $('inspDelete').hidden = isNew;
    for (const image of inspectorImages) {
      const field = inspectorLinks.get(image.id);
      field.value = savedInspectorImagePath(image.id);
      field.removeAttribute('aria-invalid');
      renderInspectorImage(image, item);
    }
    setRatingPicker(inspectorRating, item.rating);
    $('inspUnknownRating').textContent = item.rating && !VALID_RATINGS.has(item.rating) ? item.rating : '';
    setInspectorFavorite(item.fav);
    $('tagInput').value = '';
    $('charInput').value = '';
    inspectorTagEditor.render();
    charTagEditor.render();
    setInspectorSelect($('inspWorldbook'), item.boundWorldbook);
    syncWbUI(item.wbEnabled);
    for (const [key, field] of inspectorWorkshopFields) {
      const value = item.workshop[key];
      if (field.type === 'checkbox') field.checked = value;
      else if (field.matches('select')) setInspectorSelect(field, value);
      else field.value = value;
    }
    inspectorDraft.baseline = readInspectorFields();
    syncInspectorDirty();
  };

  /**
   * 把选图、拖入或粘贴内容放入当前草稿，同步打开的视图并释放旧预览地址。
   * @param {string} id 正面或背面预览元素的 ID。
   * @param {Blob|string|null|undefined} source 本地图片、外链、显式移除或撤销暂存外链。
   * @returns {void}
   */
  const stageInspectorImage = (id, source) => {
    inspectorDraft.imageReads.delete(id);
    const previous = inspectorDraft.images.get(id);
    let preview;
    if (source === undefined || (source === null && !savedInspectorImagePath(id))) inspectorDraft.images.delete(id);
    else {
      if (source === null) preview = { url: '' };
      else if (typeof source === 'string') preview = { url: source };
      else preview = { file: source, url: P.URL.createObjectURL(source) };
      inspectorDraft.images.set(id, preview);
    }
    const link = inspectorLinks.get(id);
    if (source === undefined) link.value = savedInspectorImagePath(id);
    else if (typeof source !== 'string') link.value = '';
    else if (link.value.trim() !== source) link.value = source;
    link.removeAttribute('aria-invalid');
    const thumbnail = $(id);
    renderInspectorImage(thumbnail, inspectorDraft.item, preview);
    const lightbox = $('modalLightbox');
    if (lightbox.open && lightbox.dataset.imageSide === id) syncImageLightbox(thumbnail, $('inspTitle').value);
    if (previous?.file) P.URL.revokeObjectURL(previous.url);
    syncInspectorDirty();
  };

  /**
   * 校验详情里的本地原图，再建立预览。新选择、移除或离开草稿会使旧校验结果失效。
   * @param {string} id 详情图片区的 ID。
   * @param {Blob} file 选择、拖放或粘贴的原始图片。
   * @returns {Promise<boolean>} 是否已暂存可用原图。
   */
  const stageLocalInspectorImage = (id, file) => {
    const draft = inspectorDraft;
    const read = detectImageFormat(file).then(format => {
      if (format === 'gif') throw Error('详情面板不支持本地 GIF，请选择 PNG、JPG 或 WebP。');
      if (inspectorDraft !== draft || draft.imageReads.get(id) !== read) return false;
      stageInspectorImage(id, file);
      return true;
    }).catch(error => {
      if (inspectorDraft === draft && draft.imageReads.get(id) === read) showPanelNotice(error.message);
      return false;
    }).finally(() => {
      if (inspectorDraft !== draft || draft.imageReads.get(id) !== read) return;
      draft.imageReads.delete(id);
      syncInspectorDirty();
    });
    draft.imageReads.set(id, read);
    syncInspectorDirty();
    return read;
  };

  /**
   * 读取当前单品已保存的酒馆路径，用于回填链接框与识别未修改的地址。
   * @param {string} id 正面或背面预览元素的 ID。
   * @returns {string} 已保存的原始路径，无图时为空。
   */
  const savedInspectorImagePath = id => {
    const item = inspectorDraft.item;
    return id === 'inspImgBack' ? item.backImg || itemImageUrl(item, '背面视图')
      : item.frontImg || itemImageUrl(item, '正面视图');
  };

  /**
   * 读取链接框当前应该显示的草稿外链或已保存路径，未上传的本地文件还没有地址。
   * @param {HTMLInputElement} field 图片链接输入框。
   * @returns {string} 要显示在输入框里的链接。
   */
  const currentInspectorLink = field => {
    const id = field.dataset.imageLink;
    const preview = inspectorDraft.images.get(id);
    return preview ? (preview.file ? '' : preview.url) : savedInspectorImagePath(id);
  };

  /**
   * 失焦时显示服饰标题及已知扩展名，输入框本身继续保留真实路径和外链草稿。
   * @param {HTMLInputElement} field 正面或背面的图片链接输入框。
   * @returns {void}
   */
  const syncInspectorImageLinkName = field => {
    const label = field.nextElementSibling;
    const link = field.value.trim();
    label.hidden = !link || link !== currentInspectorLink(field);
    if (label.hidden) return;
    // 酒馆原始路径可以带特殊字符，只有外链需要忽略查询参数和片段。
    const address = link.startsWith('/') ? link : link.split(/[?#]/, 1)[0];
    const extension = INSPECTOR_IMAGE_EXTENSION.exec(address)?.[0] ?? '';
    const title = inspectorFields.get('title').value.trim() || '未命名服饰';
    const hasExtension = extension && title.toLowerCase().endsWith(extension.toLowerCase());
    label.firstElementChild.textContent = hasExtension ? title.slice(0, -extension.length) : title;
    label.lastElementChild.textContent = extension;
  };

  /**
   * 先校验手输链接，再更新图片草稿。键入时不逐字加载图片。
   * @param {HTMLInputElement} field 当前正面或背面链接栏。
   * @returns {boolean} 链接语法是否有效。
   */
  const syncInspectorImageLink = field => {
    const url = field.value.trim();
    const id = field.dataset.imageLink;
    const saved = savedInspectorImagePath(id);
    if (url && url !== saved && !isImageUrl(url)) {
      field.setAttribute('aria-invalid', 'true');
      showPanelNotice('请输入完整的 HTTP 或 HTTPS 图片链接。');
      return false;
    }
    field.removeAttribute('aria-invalid');
    // 原有路径直接沿用，清空或贴回原路径用于撤销新外链。移除旧图有独立操作。
    if (url !== currentInspectorLink(field)) stageInspectorImage(id, url && url !== saved ? url : undefined);
    return true;
  };

  /**
   * 校验链接或暂存本地原图，选择图片时允许预览，等保存后再上传。
   * @param {Event} event 图片控件的变更事件。
   * @returns {void}
   */
  $('inspPaneBasic').addEventListener('change', event => {
    const field = event.target;
    if (!inspectorDraft || wardrobeOperationDialog) return;
    if (field.dataset.imageLink) {
      syncInspectorImageLink(field);
      return;
    }
    const id = field.dataset.inspectorImage;
    if (!id) return;
    const file = field.files[0];
    field.value = '';
    if (!file) return;
    void stageLocalInspectorImage(id, file);
  }, listenerOptions);

  /** 工坊和绑定页签与基础属性共用未保存状态。 */
  for (const id of ['inspPaneAI', 'inspPaneWorld']) {
    $(id).addEventListener('input', syncInspectorDirty, listenerOptions);
    $(id).addEventListener('change', syncInspectorDirty, listenerOptions);
  }

  /**
   * 输入时只更新编辑和校验状态，设置与图片写入统一留到保存。
   * @param {Event} event 基础属性编辑事件。
   * @returns {void}
   */
  $('inspPaneBasic').addEventListener('input', event => {
    const field = event.target;
    if (field.dataset.imageLink) {
      field.removeAttribute('aria-invalid');
      // 清空外链立即恢复已保存预览，留空输入框供继续键入。结束编辑时再回填路径。
      const preview = inspectorDraft?.images.get(field.dataset.imageLink);
      if (!field.value && preview?.url && !preview.file) {
        stageInspectorImage(field.dataset.imageLink, undefined);
        field.value = '';
      }
      syncInspectorImageLinkName(field);
    } else if (field.id === 'inspTitle') {
      if (field.value.trim()) field.removeAttribute('aria-invalid');
      for (const link of inspectorLinks.values()) syncInspectorImageLinkName(link);
    }
    syncInspectorDirty();
  }, listenerOptions);

  /**
   * 为新建弹窗和详情共用原图上传、直接提交与失败回收。
   * @param {object} item 草稿对应的单品或已初步校验的新建记录。
   * @param {Map<string, {file?: Blob, url: string}>} images 正背面需要写入或移除的图片。
   * @param {HTMLDialogElement|null} [dialog] 从新建弹窗提交时，将状态与错误显示在弹窗内。
   * @param {object} [patch] 编辑时只提交真正修改的字段，省略时创建。
   * @returns {Promise<boolean>} 新增或编辑是否已提交给酒馆。
   */
  const saveWardrobeItem = async (item, images, dialog = null, patch) => {
    if (wardrobeOperationDialog) return false;
    const saved = patch ? ITEMS_BY_ID.get(item.id) : item;
    if (!saved) {
      showStateSaveError(dialog, '这件服饰已删除，无法保存。');
      return false;
    }
    // 只有确实需要传输图片才锁住操作区域，移除图片和修改文字均直接提交。
    const finishOperation = [...images.values()].some(({ file, url }) => file || url)
      ? beginWardrobeOperation(dialog ?? panel, '正在上传图片…')
      : undefined;
    const created = [], retire = [];
    let savingLink = false;
    try {
      const next = { ...patch };
      if (images.size) next.extra = { ...saved.extra };
      const folder = WARDROBES.get(saved.wardrobeId)?.name;
      // 按固定顺序处理正背面，后一侧失败时只撤销本次已上传的图片。
      for (const [index, [field]] of ITEM_IMAGE_FIELDS.entries()) {
        const preview = images.get(field);
        if (!preview) continue;
        const { file, url } = preview;
        savingLink = !file && Boolean(url);
        const blob = file || (savingLink ? await readLinkedImage(url) : undefined);
        if (saved[field]) retire.push(saved[field]);
        next[field] = blob ? await storeImageToServer(folder, index === 0 ? 'front' : 'back', blob) : '';
        if (blob) created.push(next[field]);
        delete next.extra[index === 0 ? 'frontUrl' : 'backUrl'];
      }
      savingLink = false;
      const options = {
        dialog, changes: { retiredImages: retire },
        /** 订阅渲染前切换到刚提交的单品，旧草稿预览可安全释放。 */
        onCommit: () => {
          clearInspectorDraft();
          activeItemId = item.id;
          if (!patch) revealCreatedItem(ITEMS_BY_ID.get(item.id));
          switchWorkspace(sh.querySelector('[data-ws="gallery"]'));
          panel.classList.add('detail-open');
        },
      };
      const submitted = patch
        ? itemStore.updateItem(item.id, next, options)
        : itemStore.createItem({ ...item, ...next }, options);
      if (submitted) created.length = 0;
      return submitted;
    } catch (error) {
      console.warn('[甄心甄意·衣柜] 服饰保存失败', error);
      if (!listeners.signal.aborted) {
        const detail = error.message;
        const message = detail.startsWith('图片过大被服务器拒绝') ? '图片过大被服务器拒绝'
          : detail.startsWith('请选择有效的') ? detail : '无法保存图片，请重试或更换图片。';
        showStateSaveError(dialog, savingLink
          ? '外链图片保存失败：无法抓取或写入本地目录，请检查链接或下载后本地上传。' : message);
      }
      return false;
    } finally {
      void deleteServerImages(created);
      if (finishOperation) {
        finishOperation();
        syncInspectorDirty();
      }
    }
  };

  /**
   * 校验详情草稿并提交修改，失败时保留编辑内容与原图。
   * @returns {Promise<boolean>} 是否已提交单品，供切换草稿时决定能否继续。
   */
  const saveInspector = async () => {
    if (!inspectorDraft || wardrobeOperationDialog) return false;
    const draft = inspectorDraft;
    if (draft.imageReads.size) return false;
    const title = $('inspTitle');
    if (!title.value.trim()) {
      switchPane(sh.querySelector('[data-pane="inspPaneBasic"]'), INSPECTOR_TABS, '.insp-tab');
      title.setAttribute('aria-invalid', 'true');
      title.focus();
      showPanelNotice('请输入服饰标题。');
      return false;
    }
    title.removeAttribute('aria-invalid');
    for (const field of inspectorLinks.values()) {
      if (!syncInspectorImageLink(field)) {
        field.focus();
        return false;
      }
    }
    const patch = readInspectorPatch();
    patch.title = title.value.trim();
    // 规范化已导入的标签时只写草稿快照，失败后输入仍可继续编辑。
    patch.tags ??= draft.normalizedTags;
    const images = new Map();
    for (const [index, [field]] of ITEM_IMAGE_FIELDS.entries()) {
      const preview = draft.images.get(inspectorImages[index].id);
      if (preview) images.set(field, preview);
    }
    const submitted = draft.isNew
      ? await saveWardrobeItem({ ...draft.item, ...draft.baseline, ...patch }, images)
      : await saveWardrobeItem(draft.item, images, null, patch);
    if (!submitted) return false;
    showPanelNotice(draft.isNew ? '已添加服饰。' : '已保存修改。');
    return true;
  };

  /** 还原当前已存单品；新单品则恢复为刚打开时的空白草稿。 */
  const restoreInspector = () => {
    if (!inspectorDraft) return;
    const { item, isNew } = inspectorDraft;
    renderInspectorDraft(ITEMS_BY_ID.get(item.id) ?? item, isNew);
    $('inspTitle').removeAttribute('aria-invalid');
  };

  /**
   * 退出有改动的草稿前先取得用户选择，继续编辑时保持原视图与输入。
   * @param {() => void} action 确认后执行的切换或关闭动作。
   * @returns {void}
   */
  const leaveInspector = action => {
    if (wardrobeOperationDialog) return;
    if (hasInspectorChanges()) {
      inspectorLeaveAction = action;
      openModal('modalInspectorLeave');
      $('keepInspectorEditing').focus();
    } else action();
  };

  /**
   * 执行暂挂操作，校验或保存失败时留在原详情。
   * @param {boolean} save 是否在切换前保存草稿。
   * @returns {Promise<void>} 选择处理完毕。
   */
  const finishInspectorLeave = async save => {
    const action = inspectorLeaveAction;
    closeModal($('modalInspectorLeave'));
    if (!action) return;
    if (save) {
      if (!await saveInspector()) return;
    } else {
      const original = ITEMS_BY_ID.get(activeItemId);
      if (original) renderInspectorDraft(original);
      else {
        clearInspectorDraft();
        renderInspectorEmpty();
        closeDetail();
      }
    }
    action();
  };

  /** 创建尚未进入库存的新单品，让右侧面板与已有单品共享保存流程。 */
  const startInspectorItem = wardrobeId => {
    switchWorkspace(sh.querySelector('[data-ws="gallery"]'));
    const item = Object.assign(createItem(createId('WD-'), wardrobeId), { owner: currentGalleryOwner(), rating: DEFAULT_FORM_RATING });
    renderInspectorDraft(item, true);
    switchPane(sh.querySelector('[data-pane="inspPaneBasic"]'), INSPECTOR_TABS, '.insp-tab');
    panel.classList.add('detail-open');
    $('inspTitle').removeAttribute('aria-invalid');
    $('inspTitle').focus();
  };

  /**
   * 保存由可见卡片、当前详情或批量选区发起的快捷操作。
   * @param {Iterable<string>} ids 对应操作入口提交的单品 ID。
   * @param {'user'|'char'} [target] 候选池对象，省略时切换收藏。
   * @returns {void}
   */
  const applyItemShortcut = (ids, target) => {
    if (target) itemStore.setEquippedMany(ids, target);
    else itemStore.toggleFavMany(ids);
  };

  /**
   * 快捷操作提交后同步草稿基准，保留详情或套装中手动编辑过的分类。
   * @param {Set<string>} ids 已提交快捷操作的服饰 ID。
   * @returns {void}
   */
  const syncCommittedShortcutDrafts = ids => {
    if (inspectorDraft && !inspectorDraft.isNew && ids.has(inspectorDraft.item.id)) {
      const item = ITEMS_BY_ID.get(inspectorDraft.item.id);
      const owner = inspectorFields.get('owner');
      const category = inspectorFields.get('category');
      const merged = mergeItemShortcut(inspectorDraft.baseline, { owner: owner.value, category: category.value }, item);
      if (owner.value !== merged.owner) setInspectorSelect(owner, merged.owner);
      if (category.value !== merged.category) setInspectorSelect(category, merged.category);
      inspectorDraft.baseline = merged.baseline;
      inspectorDraft.item = item;
      setInspectorFavorite(item.fav);
      syncInspectorDirty();
    }
    if (ids.has(matrixOutfitId)) {
      const previous = scopedItems.get(matrixOutfitId);
      const item = ITEMS_BY_ID.get(matrixOutfitId);
      const category = $('matrixCategory');
      if (category.value === previous?.category && category.value !== item.category) setInspectorSelect(category, item.category);
    }
  };

  /** @param {string} id 已提交的单品 ID。 @returns {void} 切换详情或保留同一单品的草稿。 */
  const selectCard = id => {
    const item = ITEMS_BY_ID.get(id);
    if (!item) return;
    if (id !== activeItemId) {
      cardsById.get(activeItemId)?.classList.remove('on');
      cardsById.get(id)?.classList.add('on');
      activeItemId = id;
    }
    if (inspectorDraft?.item.id !== id || (inspectorDraft.item !== item && !hasInspectorChanges())) renderInspectorDraft(item);
  };

  /** 无单品可显示时收起详情字段，保留右栏的空状态。 */
  const renderInspectorEmpty = () => {
    inspector.hidden = false;
    $('inspEmpty').hidden = false;
    for (const section of inspectorSections) section.hidden = true;
  };

  /**
   * 首次打开合并演示弹窗时填充候选缩略图及服饰分级。
   * @returns {void}
   */
  const renderCombineList = () => {
    const list = $('combineList');
    if (list.childElementCount) return;
    list.innerHTML = Array.from(scopedItems.values(), (item, index) =>
      `<div class="combine-item ${index === 0 || index === 2 || index === 5 ? 'on' : ''}" data-ui="combine-pick">${itemThumbTpl(item)}<div class="combine-item-info"><b>${escapeHTML(item.title)}</b><small>${escapeHTML(item.category)} · ${escapeHTML(item.rating ?? NO_RATING_LABEL)}</small></div></div>`
    ).join('');
    syncCombineCount();
  };

  /** 统计合并演示弹窗中当前已勾选的单品。 */
  const syncCombineCount = () => {
    $('combineCount').textContent = `已选 ${$('combineList').querySelectorAll('.combine-item.on').length} 件单品`;
  };

  /** 收起窄屏详情，让键盘焦点回到选中卡片或新建入口。 */
  const closeDetail = () => {
    panel.classList.remove('detail-open');
    const target = detailTrigger?.isConnected ? detailTrigger : grid.querySelector('.card.on .cmeta-t');
    (target ?? grid.querySelector('.card-add') ?? closePanelButton).focus();
  };
  const GALLERY_PREFS_KEY = `${STORAGE_KEY}.gallery`;
  const GALLERY_SEARCH_DELAY = 150;
  const gallerySearch = $('gallerySearch');
  const gallerySort = $('gallerySort');
  const galleryTags = $('galleryTags');
  const galleryEmpty = $('galleryEmpty');
  const galleryAddCard = grid.firstElementChild;
  const galleryCardTemplate = PD.createElement('template');
  const ownerButtons = sh.querySelectorAll('[data-ui="owner-tab"]');
  const viewButtons = sh.querySelectorAll('[data-ui="view-mode"]');
  let galleryCounts, renderedWearSlots, gallerySearchTimer;

  /** @returns {object} 经读取校验的画廊偏好，存储不可用时使用默认值。 */
  const readGalleryPreferences = () => {
    try {
      return JSON.parse(P.localStorage.getItem(GALLERY_PREFS_KEY)) ?? {};
    } catch {
      return {};
    }
  };
  const galleryPreferences = readGalleryPreferences();
  const criteria = {
    owner: galleryPreferences.owner === 'User' ? 'User' : 'Char',
    sortKey: GALLERY_SORT_KEYS.has(galleryPreferences.sortKey) ? galleryPreferences.sortKey : 'default',
    quick: 'all', category: '', wearSlot: '', rating: undefined, tags: [], query: '', terms: [],
  };
  let galleryViewMode = galleryPreferences.view === 'list' ? 'list' : 'grid';

  /** @returns {'User'|'Char'} 新建单品应默认使用的当前归属。 */
  const currentGalleryOwner = () => criteria.owner;

  /** @returns {void} 单独保存画廊偏好，失败仍可在当前页面继续使用。 */
  const saveGalleryPreferences = () => {
    try {
      P.localStorage.setItem(GALLERY_PREFS_KEY, JSON.stringify({ owner: criteria.owner, sortKey: criteria.sortKey, view: galleryViewMode }));
    } catch (error) {
      console.warn('[甄心甄意·衣柜] 无法保存画廊偏好', error);
    }
  };

  /** @param {HTMLButtonElement} button 现有筛选按钮。 @param {boolean} pressed 是否选中。 @returns {void} */
  const setGalleryPressed = (button, pressed) => {
    button.classList.toggle('on', pressed);
    button.setAttribute('aria-pressed', String(pressed));
  };

  /** @param {'grid'|'list'} mode 网格或列表。 @returns {void} 同步布局和按钮选中状态。 */
  const applyGalleryViewMode = mode => {
    grid.classList.toggle('list', mode === 'list');
    for (const button of viewButtons) setGalleryPressed(button, button.dataset.mode === mode);
  };
  applyGalleryViewMode(galleryViewMode);
  gallerySort.value = criteria.sortKey;

  /** @param {'grid'|'list'} mode 用户选中的视图。 @returns {void} 保存变化的布局偏好。 */
  const setGalleryViewMode = mode => {
    if (galleryViewMode === mode) return;
    galleryViewMode = mode;
    applyGalleryViewMode(mode);
    saveGalleryPreferences();
  };

  /** @returns {boolean} 是否启用了可由「清除筛选」复位的条件。 */
  const hasGalleryFilters = () => criteria.quick !== 'all' || criteria.rating !== undefined
    || Boolean(criteria.category || criteria.wearSlot || criteria.tags.length || criteria.terms.length);

  /** @returns {void} 取消尚未应用的搜索，防止复位或离开面板后重新应用旧词。 */
  const cancelGallerySearch = () => {
    clearTimeout(gallerySearchTimer);
    gallerySearchTimer = undefined;
  };

  /** @returns {void} 复位当前会话的筛选，归属、排序和视图偏好继续有效。 */
  const clearGalleryFilters = () => {
    cancelGallerySearch();
    gallerySearch.value = '';
    Object.assign(criteria, { quick: 'all', category: '', wearSlot: '', rating: undefined, tags: [], query: '', terms: [] });
  };

  /** @returns {void} 反映选中项，保持按钮节点和标签行的横向滚动位置。 */
  const syncGalleryFilterControls = () => {
    for (const [action, selected] of [
      ['gallery-quick', criteria.quick], ['gallery-category', criteria.category],
      ['gallery-part', criteria.wearSlot], ['gallery-rating', ratingOption(criteria.rating)],
    ]) {
      for (const button of sh.querySelectorAll(`[data-ui="${action}"]`)) setGalleryPressed(button, button.dataset.value === selected);
    }
    const selectedTags = new Set(criteria.tags);
    for (const button of galleryTags.children) {
      const { value } = button.dataset;
      setGalleryPressed(button, value === undefined ? !selectedTags.size : selectedTags.has(value));
    }
  };

  /** @returns {void} 只在部位配置变化时补齐侧栏和表单选项，保留正在编辑的值。 */
  const syncGalleryParts = () => {
    if (renderedWearSlots === wearSlots) return;
    const parts = currentPartCategories();
    $('galleryParts').innerHTML = parts.map(({ id, name, dot }, index) => `<li>${navTpl(escapeHTML(name), '',
      `<i class="cat-dot" style="background:${dot}"></i>`, { countId: `galleryPart${index}`, action: 'gallery-part', value: id })}</li>`).join('');
    if (renderedWearSlots) {
      for (const field of [$('inspWearSlot'), $('addWearSlot')]) {
        const value = field.value;
        field.innerHTML = wearSlotOptionsTpl();
        setInspectorSelect(field, value);
      }
    }
    renderedWearSlots = wearSlots;
  };

  /**
   * 范围、归属或库存改变后更新计数和芯片。搜索及排序沿用这个结果。
   * @returns {void}
   */
  const refreshGalleryCounts = () => {
    syncGalleryParts();
    galleryCounts = computeCounts(scopedItems.values(), criteria);
    const { top, quick, categories, parts, ownerItems } = galleryCounts;
    $('topGalleryCount').textContent = top.total;
    $('galleryUserCount').textContent = top.User;
    $('galleryCharCount').textContent = top.Char;
    $('poolUserCount').textContent = `${top.user} 件`;
    $('poolCharCount').textContent = `${top.char} 件`;
    $('statusPoolText').textContent = `● USER 候选 (${top.user}件) / Char 候选 (${top.char}件)`;
    $('galleryOwnerLabel').textContent = ITEM_OWNER_LABELS.get(criteria.owner);
    for (const button of ownerButtons) setGalleryPressed(button, button.dataset.owner === criteria.owner);
    for (const [key, , countId] of GALLERY_SHORTCUTS) $(countId).textContent = quick[key];
    CATEGORIES.forEach(({ name }, index) => { $(`galleryCategory${index}`).textContent = categories.get(name) ?? 0; });
    currentPartCategories().forEach(({ id }, index) => { $(`galleryPart${index}`).textContent = parts.get(id) ?? 0; });
    const chips = deriveTagChips(ownerItems);
    const availableTags = new Set(chips.map(({ tag }) => tag));
    criteria.tags = criteria.tags.filter(tag => availableTags.has(tag));
    // 筛选词、分级及分类不改变标签行的数据来源，选中的芯片不会因此消失。
    galleryTags.innerHTML = '<button type="button" class="tag-pill" data-ui="tag-filter">全部标签</button>'
      + chips.map(({ tag, count }) => `<button type="button" class="tag-pill" data-ui="tag-filter" data-value="${escapeHTML(tag)}">${escapeHTML(tag)} <span>${count}</span></button>`).join('');
  };

  /**
   * 渲染当前画廊结果并剔除隐藏的批量勾选，保留未变化的卡片节点和详情草稿。
   * @returns {void}
   */
  const renderGalleryResults = () => {
    const { quick, sortKey } = criteria;
    const sorted = sortItems(filterItems(galleryCounts.ownerItems, criteria), sortKey === 'default' && quick === 'recent' ? 'recent' : sortKey);
    const next = new Map(sorted.map(item => [item.id, item]));
    const focus = sh.activeElement;
    const focusedId = focus?.closest('.card')?.dataset.id;
    const focusedAction = focus?.dataset.ui;

    for (const id of visibleItems.keys()) {
      if (next.has(id)) continue;
      cardsById.get(id).remove();
      cardsById.delete(id);
      batchIds.delete(id);
    }
    let previous = galleryAddCard;
    for (const [id, item] of next) {
      let card = cardsById.get(id);
      if (!card || visibleItems.get(id) !== item) {
        galleryCardTemplate.innerHTML = itemCardTpl(item, activeItemId, batchIds.has(id));
        const fresh = galleryCardTemplate.content.firstElementChild;
        card?.replaceWith(fresh);
        cardsById.set(id, card = fresh);
      }
      card.classList.toggle('on', id === activeItemId);
      if (previous.nextElementSibling !== card) previous.after(card);
      previous = card;
    }
    visibleItems.clear();
    for (const [id, item] of next) visibleItems.set(id, item);

    galleryEmpty.hidden = next.size > 0;
    if (galleryEmpty.hidden === false) {
      const filtered = hasGalleryFilters();
      $('galleryEmptyMessage').textContent = filtered ? '没有符合筛选条件的服饰。' : '当前标签页还没有服饰。';
      $('galleryClearFilters').hidden = !filtered;
    }
    if (focusedId && sh.activeElement !== focus) {
      const card = cardsById.get(focusedId);
      const nextFocus = focusedAction ? card?.querySelector(`[data-ui="${focusedAction}"]`) : card?.querySelector('.cmeta-t');
      (nextFocus ?? galleryAddCard).focus({ preventScroll: true });
    }
    syncGalleryFilterControls();
    syncBatchControls();
  };

  /** @param {'User'|'Char'} owner 要显示的归属页。 @returns {void} 保存并同步当前页。 */
  const selectGalleryOwner = owner => {
    if (criteria.owner === owner) return;
    criteria.owner = owner;
    saveGalleryPreferences();
    refreshGalleryCounts();
    renderGalleryResults();
  };

  /** @param {HTMLButtonElement} button 当前画廊筛选按钮。 @returns {void} 应用对应的临时条件。 */
  const applyGalleryFilter = button => {
    const { ui, value } = button.dataset;
    switch (ui) {
      case 'gallery-quick': criteria.quick = value; break;
      case 'gallery-rating': criteria.rating = ratingFromOption(value); break;
      case 'gallery-category': criteria.category = criteria.category === value ? '' : value; break;
      case 'gallery-part': criteria.wearSlot = criteria.wearSlot === value ? '' : value; break;
      case 'tag-filter': {
        const tags = new Set(criteria.tags);
        if (value === undefined) tags.clear();
        else if (!tags.delete(value)) tags.add(value);
        criteria.tags = [...tags];
        break;
      }
      case 'gallery-clear': clearGalleryFilters(); break;
    }
    renderGalleryResults();
    if (ui === 'gallery-clear') gallerySearch.focus();
  };

  /** @returns {void} 切换分类页签时清除另一页签的单选条件。 */
  const clearGalleryCategoryFilters = () => {
    if (!criteria.category && !criteria.wearSlot) return;
    criteria.category = criteria.wearSlot = '';
    renderGalleryResults();
  };

  /** @returns {boolean} 读取当前输入并解析搜索词，输入相同则沿用已有词。 */
  const readGallerySearch = () => {
    if (criteria.query === gallerySearch.value) return false;
    criteria.query = gallerySearch.value;
    criteria.terms = parseSearch(criteria.query);
    return true;
  };

  /** @returns {void} 把连续输入合并为一次派生和渲染。 */
  const scheduleGallerySearch = () => {
    cancelGallerySearch();
    gallerySearchTimer = setTimeout(() => {
      gallerySearchTimer = undefined;
      if (readGallerySearch()) renderGalleryResults();
    }, GALLERY_SEARCH_DELAY);
  };

  /** @param {InputEvent} event 搜索输入变化。 @returns {void} 输入法组合完成前保持现有结果。 */
  const onGallerySearchInput = event => {
    if (!event.isComposing) scheduleGallerySearch();
  };
  gallerySearch.addEventListener('input', onGallerySearchInput, listenerOptions);
  gallerySearch.addEventListener('compositionstart', cancelGallerySearch, listenerOptions);
  gallerySearch.addEventListener('compositionend', scheduleGallerySearch, listenerOptions);

  /** @returns {void} 选中新的排序后保留偏好，并只重排画廊结果。 */
  const changeGallerySort = () => {
    if (criteria.sortKey === gallerySort.value) return;
    criteria.sortKey = gallerySort.value;
    saveGalleryPreferences();
    renderGalleryResults();
  };
  gallerySort.addEventListener('change', changeGallerySort, listenerOptions);

  /**
   * 仅在原生画廊对话框内处理搜索快捷键，搜索输入的按键留在面板内。
   * @param {KeyboardEvent} event 当前对话框内的按键。
   * @returns {void}
   */
  const handleGalleryShortcut = event => {
    const target = event.target;
    if (target === gallerySearch && event.key !== 'Escape') event.stopPropagation();
    if (event.defaultPrevented || event.isComposing || event.key.toLowerCase() !== 'k' || !(event.ctrlKey || event.metaKey)
      || event.altKey || event.shiftKey || !panel.open || $('wsGallery').hidden || sh.querySelector('dialog.backdrop[open]')) return;
    if (target !== gallerySearch && (target.isContentEditable || target.closest('input, textarea, select'))) return;
    if (!gallerySearch.getClientRects().length) return;
    event.preventDefault();
    event.stopPropagation();
    gallerySearch.focus();
  };
  panel.addEventListener('keydown', handleGalleryShortcut, listenerOptions);

  /**
   * 保存新衣后在库存发布前调整归属和筛选，确保第一次渲染就包含新卡。
   * @param {object} item 刚提交的单品。
   * @returns {void}
   */
  const revealCreatedItem = item => {
    cancelGallerySearch();
    readGallerySearch();
    if (!matchesGalleryOwner(item.owner, criteria.owner)) {
      criteria.owner = item.owner === 'User' ? 'User' : 'Char';
      saveGalleryPreferences();
    }
    if (!filterItems([item], criteria).length) clearGalleryFilters();
  };

  /**
   * 从已提交库存重建衣柜范围，再更新画廊及依赖完整范围的视图。
   * @param {boolean} [pickFirst] 首次打开或切换到无详情的范围时可选择第一件。
   * @param {boolean} [refreshMatrix] 是否重绘搭配台，与画廊筛选无关。
   * @returns {void}
   */
  const refreshWardrobeView = (pickFirst = false, refreshMatrix = true) => {
    const wardrobeIds = new Set(WARDROBE_GROUPS.get(wardrobeScope)?.wardrobeIds ?? [wardrobeScope]);
    scopedItems.clear();
    for (const [id, item] of ITEMS_BY_ID) if (wardrobeIds.has(item.wardrobeId)) scopedItems.set(id, item);
    if (activeItemId && !ITEMS_BY_ID.has(activeItemId)) {
      activeItemId = undefined;
      detailTrigger = null;
      panel.classList.remove('detail-open');
      clearInspectorDraft();
    }
    refreshGalleryCounts();
    renderGalleryResults();
    if (!inspectorDraft?.isNew) {
      const selected = activeItemId ?? (pickFirst ? visibleItems.keys().next().value : undefined);
      if (selected) selectCard(selected);
      else renderInspectorEmpty();
    }
    $('storedItemCount').textContent = `${ITEMS_BY_ID.size} 件`;
    $('combineList').replaceChildren();
    if (refreshMatrix) {
      renderMatrixOutfitList();
      renderMatrixUI();
    }
  };

  /** @param {object} change 已提交的库存变更。 @returns {void} 同步草稿和范围内的派生结果。 */
  const onGalleryInventoryChange = ({ type, ids }) => {
    if (type === 'shortcut') syncCommittedShortcutDrafts(ids);
    refreshWardrobeView(type === 'scope', type !== 'shortcut');
  };
  const stopInventorySubscription = itemStore.subscribe(onGalleryInventoryChange);

  /** @param {string} scope 已选的衣柜或组合 ID。 @returns {void} 切范围时继续保留详情草稿。 */
  const selectWardrobeScope = scope => {
    if ((!WARDROBE_GROUPS.has(scope) && !WARDROBES.has(scope)) || wardrobeScope === scope) return;
    wardrobeScope = scope;
    wardrobeSelect.value = scope;
    $('statusWardrobe').textContent = wardrobeSelect.selectedOptions[0].textContent;
    refreshWardrobeView(true);
  };

  /** @returns {void} 按主下拉框显示的值切换范围。 */
  const changeWardrobeScope = () => selectWardrobeScope(wardrobeSelect.value);
  wardrobeSelect.addEventListener('change', changeWardrobeScope, listenerOptions);
  const addOutfitDialog = $('modalAddOutfit');
  const addOutfitImageFields = ADD_IMAGE_INPUT_IDS.map(bindAddImagePreview);

  /**
   * 绑定每侧的链接输入与预览，使两侧各自更新并共用提交入口。
   * @param {string} id 图片链接输入框的 ID。
   * @returns {{input: HTMLInputElement, readSource: () => Blob|string, syncPreview: (visible: boolean) => void}} 输入框、草稿读取和预览更新入口。
   */
  function bindAddImagePreview(id) {
    const input = $(id);
    const preview = $(`${id}Preview`);
    const image = preview.querySelector('img');
    const status = preview.querySelector('[role="status"]');
    const zoom = $(`${id}Zoom`);
    const remove = $(`${id}Remove`);
    const picker = $(`${id}File`);
    let file;
    let objectUrl;
    let previewTimer;

    /** 返回本侧草稿图片或去掉首尾空白的链接，供预览和提交共用。 @returns {Blob|string} 当前图片来源。 */
    const readSource = () => file ?? input.value.trim();

    /** 释放本卡片独占的预览地址，草稿文件可保留到下次打开。 @returns {void} */
    const releaseObjectUrl = () => {
      if (objectUrl) P.URL.revokeObjectURL(objectUrl);
      objectUrl = undefined;
    };

    /**
     * 切换预览图和状态文字，让加载失败仍有明确反馈。
     * @param {string} [message] 状态文字，省略时展示已加载的图片。
     * @returns {void}
     */
    const showStatus = (message = '') => {
      image.hidden = Boolean(message);
      status.hidden = !message;
      status.textContent = message;
      zoom.disabled = Boolean(message);
    };

    /**
     * 同步本地图片或外链预览，关闭时停止加载并释放临时地址。
     * @param {boolean} visible 弹窗是否需要展示该预览。
     * @returns {void}
     */
    const syncPreview = visible => {
      clearTimeout(previewTimer);
      const source = visible ? readSource() : '';
      const linked = typeof source === 'string';
      if (linked) releaseObjectUrl();
      const url = linked ? source : (objectUrl ??= P.URL.createObjectURL(source));
      remove.disabled = !url;
      input.placeholder = file?.name || (file ? '剪贴板图片' : '图片链接');
      if (!url || (linked && !isImageUrl(url))) {
        image.removeAttribute('src');
        showStatus(url ? '图片链接无效' : '暂无图片');
        return;
      }
      if (image.getAttribute('src') === url) return;
      showStatus('加载中…');
      image.src = url;
    };

    /**
     * 暂存一张图片，链接与本地文件互斥。空链接用于清除本侧草稿。
     * @param {Blob|string} source 本地图片、图片链接或空字符串。
     * @returns {void}
     */
    const stageImage = source => {
      releaseObjectUrl();
      file = typeof source === 'string' ? undefined : source;
      input.value = file ? '' : source;
      clearModalToast(addOutfitDialog);
      syncPreview(true);
    };

    /**
     * 合并连续键入，等链接稳定后再发起图片请求。
     * @returns {void}
     */
    input.addEventListener('input', () => {
      file = undefined;
      clearTimeout(previewTimer);
      previewTimer = setTimeout(() => syncPreview(true), 350);
    }, listenerOptions);
    /** 选择本侧图片，保留原文件给已有的保存流程。 @returns {void} */
    $(`${id}Choose`).addEventListener('click', () => picker.click(), listenerOptions);
    /** 读完文件后清空选择框，允许移除后再次选择同一张。 @returns {void} */
    picker.addEventListener('change', () => {
      const selected = picker.files[0];
      picker.value = '';
      if (selected) stageImage(selected);
    }, listenerOptions);
    /** 清空本侧图片后让键盘用户回到仍可编辑的链接框。 @returns {void} */
    remove.addEventListener('click', () => {
      stageImage('');
      input.focus();
    }, listenerOptions);
    /** 放大已加载的图片，复用详情页的查看弹窗。 @returns {void} */
    zoom.addEventListener('click', () => {
      syncImageLightbox(image, $('addTitle').value.trim());
      openModal('modalLightbox');
    }, listenerOptions);
    /**
     * 只接管文件拖放，链接框仍可使用浏览器原生文本拖放。
     * @param {DragEvent} event 当前拖动事件。
     * @returns {void}
     */
    preview.addEventListener('dragover', event => {
      if (!event.dataTransfer.types.includes('Files')) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'copy';
    }, listenerOptions);
    /** 将落在卡片中的原文件暂存到对应一侧。 @param {DragEvent} event 放下文件的事件。 @returns {void} */
    preview.addEventListener('drop', event => {
      const dropped = event.dataTransfer.files[0];
      if (!dropped) return;
      event.preventDefault();
      stageImage(dropped);
    }, listenerOptions);
    /**
     * 卡片聚焦时接收粘贴的图片。链接框里的链接及普通文字沿用原生粘贴行为。
     * @param {ClipboardEvent} event 本次用户发起的粘贴事件。
     * @returns {void}
     */
    preview.addEventListener('paste', event => {
      if (!event.clipboardData) return;
      let source;
      try {
        source = readClipboardImage(event.clipboardData);
      } catch {
        showModalError(addOutfitDialog, '剪贴板里的图片数据无法读取。', input);
        return;
      }
      if (!source || (event.target === input && typeof source === 'string')) return;
      event.preventDefault();
      stageImage(source);
    }, listenerOptions);
    /** 提交成功重置表单时同步清掉对应文件草稿。 @returns {void} */
    addOutfitForm.addEventListener('reset', () => stageImage(''), listenerOptions);
    /** 图片加载完成后展示完整预览。 */
    image.addEventListener('load', () => showStatus(), listenerOptions);
    /** 在对应视图显示失败状态，链接仍可继续编辑或提交。 */
    image.addEventListener('error', () => showStatus('图片无法预览'), listenerOptions);
    return { input, readSource, syncPreview };
  }

  /**
   * 按弹窗的打开、关闭或卸载状态同步两张预览。
   * @param {boolean} visible 弹窗是否可见。
   * @returns {void}
   */
  const syncAddImagePreviews = visible => {
    for (const { syncPreview } of addOutfitImageFields) syncPreview(visible);
  };

  /** 脚本卸载时清理预览任务，即使弹窗仍处于保存流程中。 */
  listeners.signal.addEventListener('abort', () => syncAddImagePreviews(false), { once: true });

  /**
   * 校验新建表单，按存档格式提交分级，并独立保存归属和快捷按钮指定的候选状态。
   * @param {SubmitEvent} event 新服装表单提交。
   * @returns {Promise<void>} 已添加服装，或保留输入供用户修改。
   */
  addOutfitForm.addEventListener('submit', async event => {
    event.preventDefault();
    const dialog = addOutfitDialog;
    if (!dialog.open || wardrobeOperationDialog) return;
    const group = WARDROBE_GROUPS.get(wardrobeScope);
    const target = $('addWardrobe');
    const wardrobeId = group ? target.value : wardrobeScope;
    if (group && !group.wardrobeIds.includes(wardrobeId)) {
      showModalError(dialog, '请选择存入组合中的哪个衣柜。', target);
      return;
    }
    const titleField = $('addTitle');
    const title = titleField.value.trim();
    if (!title) {
      showModalError(dialog, '请输入服饰标题。', titleField);
      return;
    }
    // 保存入口统一校验外链，预览中的本地文件继续按原图保存。
    const images = new Map();
    for (const [index, [field]] of ITEM_IMAGE_FIELDS.entries()) {
      const { input, readSource } = addOutfitImageFields[index];
      const source = readSource();
      if (!source) continue;
      if (typeof source === 'string' && !isImageUrl(source)) {
        showModalError(dialog, '请输入完整的 HTTP 或 HTTPS 图片链接。', input);
        return;
      }
      images.set(field, typeof source === 'string' ? { url: source } : { file: source });
    }
    // 直接点提交也收录尚未按回车的标签，失败时保留用户原来的输入。
    const tags = addTags.slice();
    const pendingTag = addTagEditor.readPending();
    if (pendingTag && !tags.includes(pendingTag)) tags.push(pendingTag);
    const rating = $('addRatingPicker');
    const item = Object.assign(createItem(createId('WD-'), wardrobeId), {
      title, tags,
      owner: $('addOwner').value,
      equippedUser: event.submitter?.value === 'user',
      equippedChar: event.submitter?.value === 'char',
      category: $('addCategory').value,
      wearSlot: $('addWearSlot').value,
      rating: readRatingPicker(rating),
      desc: $('addDesc').value.trim(),
    });
    if (!await saveWardrobeItem(item, images, dialog)) return;
    addOutfitForm.reset();
    addTags.length = 0;
    addTagEditor.render();
    setRatingPicker(rating, DEFAULT_FORM_RATING);
    closeModal(dialog);
    const focusTarget = narrowLayout.matches ? backButton : cardsById.get(item.id)?.querySelector('.cmeta-t');
    (focusTarget ?? closePanelButton).focus();
    showPanelNotice('已添加服饰。');
  }, listenerOptions);

  /**
   * 为画廊粘贴确认实际衣柜，随后继续保存剪贴板中的图片。
   * @param {SubmitEvent} event 组合衣柜选择表单提交。
   * @returns {void}
   */
  $('pickAddWardrobeForm').addEventListener('submit', event => {
    event.preventDefault();
    const dialog = $('modalPickAddWardrobe');
    const start = startItemAfterWardrobeChoice;
    if (!dialog.open || !start || wardrobeOperationDialog) return;
    const target = $('pickAddWardrobe');
    const wardrobeId = target.value;
    if (!WARDROBE_GROUPS.get(wardrobeScope)?.wardrobeIds.includes(wardrobeId)) {
      showModalError(dialog, '请选择存入组合中的哪个衣柜。', target);
      return;
    }
    closeModal(dialog);
    void start(wardrobeId);
  }, listenerOptions);

  /** 读取组合表单，校验名称和最少成员数，再保存新组合或更新原组合。 */
  wardrobeGroupForm.addEventListener('submit', event => {
    event.preventDefault();
    const currentId = wardrobeGroupForm.dataset.groupId;
    const name = readWardrobeName(wardrobeGroupName, WARDROBE_GROUPS, currentId, '组合');
    if (!name) return;
    const wardrobeIds = new P.FormData(wardrobeGroupForm).getAll('wardrobe');
    if (wardrobeIds.length < 2) {
      showModalError(wardrobeDialog, '请至少选择两个衣柜。', wardrobeGroupMembers.querySelector('input'));
      return;
    }
    const id = currentId || 'wg-' + P.crypto.getRandomValues(new Uint32Array(2)).join('-');
    if (saveWardrobeGroup(id, { id, name, wardrobeIds })) {
      closeWardrobeGroupEditor();
      showModalToast(wardrobeDialog, currentId ? '组合已更新。' : '组合已创建。', 'success');
    }
  }, listenerOptions);

  /** 提交新增或重命名。提交成功才改管理行，失败时保留用户输入和原有名称。 */
  wardrobeDialog.addEventListener('submit', event => {
    event.preventDefault();
    if (event.target === wardrobeGroupForm) return;
    const row = event.target.closest('.wardrobe-row');
    const input = event.target.querySelector('input');
    const id = row?.dataset.wardrobeId;
    const name = readWardrobeName(input, WARDROBES, id, '衣柜');
    if (!name) return;
    if (!row) {
      const wardrobe = { id: 'wb-' + P.crypto.getRandomValues(new Uint32Array(2)).join('-'), name };
      if (!saveWardrobe(wardrobe)) return;
      wardrobeList.insertAdjacentHTML('beforeend', wardrobeRowTpl(wardrobe, 0));
      syncWardrobeManagerCounts();
      syncWardrobeGroupEmptyState();
      input.value = '';
      input.focus();
      showModalToast(wardrobeDialog, '衣柜已添加。', 'success');
      return;
    }
    const wardrobe = WARDROBES.get(id);
    const renamed = wardrobe.name !== name;
    if (renamed) {
      if (!saveWardrobe({ ...wardrobe, name })) return;
      row.querySelector('.wardrobe-name').textContent = name;
      row.querySelector('[data-ui="wardrobe-rename"]').setAttribute('aria-label', `重命名衣柜 ${name}`);
      row.querySelector('[data-ui="wardrobe-delete"]').setAttribute('aria-label', `删除衣柜 ${name}`);
    }
    setWardrobeEditor(row, false);
    if (renamed) showModalToast(wardrobeDialog, '衣柜已重命名。', 'success');
  }, listenerOptions);

  /**
   * 将选中的服饰一次提交到目标衣柜，成功后更新索引和清空勾选。
   * @param {SubmitEvent} event 批量移动表单的提交事件。
   * @returns {void}
   */
  $('batchMoveForm').addEventListener('submit', event => {
    event.preventDefault();
    if (!batchIds.size) return;
    const target = $('batchWardrobe');
    const wardrobeId = target.value;
    if (!WARDROBES.has(wardrobeId)) {
      showModalError(batchMoveDialog, '请选择目标衣柜。', target);
      return;
    }
    const submitted = itemStore.moveItems(wardrobeId, batchIds, {
      dialog: batchMoveDialog,
      /** 移动提交后清除已完成操作的勾选。 */
      onCommit: () => batchIds.clear(),
    });
    if (!submitted) return;
    closeModal();
    $('btnToggleBatch').focus();
    showPanelNotice('已移动服饰。');
  }, listenerOptions);

  let selectNeighborAfterDelete;

  /**
   * 固定本次删除的目标，提示删除名称及受影响的套装，默认焦点落在取消。
   * @param {Set<string>} ids 待删除的服饰 ID。
   * @param {boolean} [selectNeighbor] 是否在删除详情单品后选择相邻卡片。
   * @returns {void}
   */
  const openDelete = (ids, selectNeighbor = false) => {
    pendingDeletion = new Set([...ids].filter(id => ITEMS_BY_ID.has(id)));
    if (!pendingDeletion.size) return;
    selectNeighborAfterDelete = selectNeighbor;
    let message;
    if (pendingDeletion.size === 1) {
      const item = ITEMS_BY_ID.get(pendingDeletion.values().next().value);
      const title = item.title || '未命名服饰';
      message = getItemOutfit(item)
        ? `确定从套装库和单品画廊删除「${title}」？`
        : `确定删除「${title}」？`;
    } else message = `确定删除选中的 ${pendingDeletion.size} 件服饰？`;
    const affected = countAffectedOutfits(ITEMS_BY_ID.values(), pendingDeletion);
    $('deletePrompt').textContent = affected ? `${message}将清空 ${affected} 个套装中的相关槽位。` : message;
    openModal('modalConfirm');
    $('modalConfirm').querySelector('.modal-f [data-ui="close-modals"]').focus();
  };

  /**
   * 库存发布前移除已删服饰的勾选和搭配引用，避免视图重绘时选中已删除的记录。
   * @param {Set<string>} ids 已提交删除的服饰 ID。
   * @param {string} [neighbor] 删除详情单品后要选中的相邻服饰。
   * @returns {void}
   */
  const clearDeletedItemSelection = (ids, neighbor) => {
    for (const id of ids) batchIds.delete(id);
    for (const slot of SLOTS_BY_ID.values()) if (ids.has(slot.itemId)) slot.itemId = null;
    if (ids.has(matrixOutfitId)) resetMatrixDraft();
    if (!ids.has(activeItemId)) return;
    clearInspectorDraft();
    activeItemId = neighbor;
    detailTrigger = null;
    if (!neighbor) panel.classList.remove('detail-open');
  };

  /**
   * 提交选中服饰的删除，成功后关闭确认弹窗并恢复操作焦点。
   * @returns {void}
   */
  const deleteItems = () => {
    const dialog = $('modalConfirm');
    if (!dialog.open) return;
    const ids = [...visibleItems.keys()];
    const index = ids.indexOf(activeItemId);
    const neighbor = selectNeighborAfterDelete && index !== -1 ? ids[index + 1] ?? ids[index - 1] : undefined;
    const options = {
      dialog,
      /** @returns {void} 发布前清理选择，并在逐件删除时保留相邻项。 */
      onCommit: () => clearDeletedItemSelection(pendingDeletion, neighbor),
    };
    if (!itemStore.deleteItems(pendingDeletion, options)) return;
    closeModal(dialog);
    showPanelNotice('已删除服饰。');
    if (!$('wsMatrix').hidden) $('matrixNewDraft').focus();
    else if (gwrap.classList.contains('batch-mode')) $('btnToggleBatch').focus();
    else if (narrowLayout.matches && activeItemId && selectNeighborAfterDelete) backButton.focus();
    else (cardsById.get(activeItemId)?.querySelector('.cmeta-t') ?? grid.querySelector('.card-add')).focus();
  };

  const ioDialog = $('modalIO');
  const ioPages = ioDialog.querySelectorAll('[data-io-page]');
  const ioTabs = ioDialog.querySelectorAll('[data-ui="io-tab"]');
  const ioDropzone = $('ioDropzone');
  const jsonImportFile = $('wardrobeJsonFile');
  const zipImportFile = $('wardrobeZipFile');
  const exportFilters = $('backupExportFilters');
  const exportButtons = ioDialog.querySelectorAll('[data-ui="export-wardrobe-json"], [data-ui="export-wardrobe-zip"]');
  let pendingImport;
  let pendingExport;

  /**
   * 切换导入导出主页的「导出 / 导入」页签，避免同一视图堆叠过多表单与按钮。
   * @param {'export'|'import'} tabKey 要显示的页签键。
   * @returns {void}
   */
  const switchIOTab = tabKey => {
    const isImport = tabKey === 'import';
    for (const button of ioTabs) {
      const selected = button.dataset.ioTab === tabKey;
      button.classList.toggle('on', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    const exportPane = $('ioPaneExport');
    const importPane = $('ioPaneImport');
    if (exportPane) exportPane.hidden = isImport;
    if (importPane) importPane.hidden = !isImport;
    clearModalToast(ioDialog);
  };

  /**
   * 切换导入导出窗口内容，将焦点移到当前页面的首个操作。
   * @param {string} page 当前页面的 ID。
   * @returns {void}
   */
  const showIOPage = page => {
    const isDuplicatePrompt = page === 'duplicates';
    ioDialog.classList.toggle('io-duplicates', isDuplicatePrompt);
    $('modalIO-title').textContent = isDuplicatePrompt ? '发现重复服装' : '导入 / 导出衣柜数据包';
    if (isDuplicatePrompt) ioDialog.setAttribute('aria-describedby', 'importDuplicateMessage');
    else ioDialog.removeAttribute('aria-describedby');
    for (const section of ioPages) section.hidden = section.dataset.ioPage !== page;
    ioDialog.querySelector(`[data-io-page="${page}"] :is(summary, button)`)?.focus();
  };

  /** 返回导入导出入口，释放暂存的大文件和图片引用。 */
  const resetBackupPanel = () => {
    pendingImport = pendingExport = undefined;
    clearModalToast(ioDialog);
    showIOPage('home');
  };

  /** @returns {void} 打开导入导出对话框并重置本次筛选、页签和图片压缩。 */
  const openBackupPanel = () => {
    renderBackupFilters();
    $('backupCompressImages').checked = false;
    switchIOTab('export');
    resetBackupPanel();
    openModal('modalIO');
    showIOPage('home');
  };

  /**
   * 从最新版配置重建导出选项。每次打开默认选中所有衣柜，分类组为空时表示全部。
   * @returns {void}
   */
  const renderBackupFilters = () => {
    const groups = [
      ['backupWardrobeFilter', 'wardrobe', [...WARDROBES.values()]],
      ['backupCategoryFilter', 'category', [{ id: '', name: '待整理' }, ...CATEGORIES.map(({ name }) => ({ id: name, name }))]],
      ['backupPartFilter', 'part', [{ id: '', name: '未指定' }, { id: 'pending', name: '待整理' }, ...currentPartCategories()]],
    ];
    for (const [id, name, options] of groups) {
      const group = $(id);
      group.open = name === 'wardrobe';
      const isWardrobe = name === 'wardrobe';
      const master = isWardrobe
        ? '<label class="io-chip io-chip-master"><input type="checkbox" id="backupWardrobeAll" checked><span>全选</span></label>'
        : '';
      const reset = isWardrobe
        ? ''
        : `<button type="button" class="link io-filter-reset" data-ui="io-reset-filter" data-filter="${name}" hidden>重置为全部</button>`;
      const choices = options.map(({ id: optionId, name: label }) =>
        `<label class="io-chip"><input type="checkbox" name="${name}" value="${escapeHTML(optionId)}"${isWardrobe ? ' checked' : ''}><span>${escapeHTML(label)}</span></label>`);
      group.querySelector('fieldset').innerHTML = master + choices.join('') + reset;
    }
    syncBackupFilters();
  };

  /**
   * 读取三组已勾选的键，保留表示未分类或未指定的空字符串。
   * @returns {{wardrobeIds: Set<string>, categories: Set<string>, parts: Set<string>}} 本次导出条件。
   */
  const readBackupFilters = () => {
    const filters = { wardrobeIds: new Set(), categories: new Set(), parts: new Set() };
    const byName = { wardrobe: filters.wardrobeIds, category: filters.categories, part: filters.parts };
    for (const input of exportFilters.querySelectorAll('input[name]:checked')) byName[input.name].add(input.value);
    return filters;
  };

  /** @returns {void} 同步全选状态、导出按钮和当前筛选的实际件数。 */
  const syncBackupFilters = () => {
    const filters = readBackupFilters();
    const { wardrobeIds, categories, parts } = filters;
    const master = $('backupWardrobeAll');
    master.checked = wardrobeIds.size === WARDROBES.size;
    master.indeterminate = wardrobeIds.size > 0 && !master.checked;

    const wardrobeSummary = $('backupWardrobeFilter').querySelector('small');
    wardrobeSummary.textContent = master.checked ? '全部' : `已选 ${wardrobeIds.size} / ${WARDROBES.size}`;
    wardrobeSummary.classList.toggle('has-selection', !master.checked);

    for (const [groupId, filterName, selectedSize] of [
      ['backupCategoryFilter', 'category', categories.size],
      ['backupPartFilter', 'part', parts.size],
    ]) {
      const group = $(groupId);
      const summary = group.querySelector('small');
      summary.textContent = selectedSize ? `已选 ${selectedSize} 项` : '全部';
      summary.classList.toggle('has-selection', selectedSize > 0);
      const resetButton = group.querySelector(`[data-ui="io-reset-filter"][data-filter="${filterName}"]`);
      if (resetButton) resetButton.hidden = selectedSize === 0;
    }

    const count = selectWardrobeExportItems(ITEMS_BY_ID.values(), filters).length;
    const noMatches = !count && (categories.size > 0 || parts.size > 0);
    const invalid = !wardrobeIds.size || noMatches;
    for (const button of exportButtons) button.disabled = invalid;
    const countEl = $('backupItemCount');
    countEl.textContent = !wardrobeIds.size ? '至少选择一个衣柜'
      : noMatches ? '没有符合条件的服饰，请调整筛选' : `共匹配 ${count} 件服饰`;
    countEl.classList.toggle('is-warning', invalid);
  };

  /**
   * 清空指定分类筛选组的勾选，恢复为「全部」状态。
   * @param {string} filterName 筛选组字段名（category 或 part）。
   * @returns {void}
   */
  const resetBackupFilterGroup = filterName => {
    for (const input of exportFilters.querySelectorAll(`input[name="${filterName}"]:checked`)) input.checked = false;
    clearModalToast(ioDialog);
    syncBackupFilters();
  };

  /**
   * 应用衣柜全选切换，再按最终选项刷新一次件数。
   * @param {Event} event 筛选复选框的变更事件。
   * @returns {void}
   */
  const changeBackupFilters = event => {
    const { target } = event;
    if (target.id === 'backupWardrobeAll') {
      for (const input of exportFilters.querySelectorAll('[name="wardrobe"]')) input.checked = target.checked;
    }
    clearModalToast(ioDialog);
    syncBackupFilters();
  };
  exportFilters.addEventListener('change', changeBackupFilters, listenerOptions);

  /** 汇总导入所需的当前数据，索引用于稳定匹配衣柜、单品和组合。 */
  const currentBackupState = () => ({
    wardrobes: WARDROBES, groups: WARDROBE_GROUPS, items: ITEMS_BY_ID,
    settings, wearSlots, placeholder: defaultWardrobeIsPlaceholder,
  });

  /**
   * 读取并解析备份文件，核对重复服装。无重复时直接导入，有重复时等待批量处理选择。
   * @param {File} file 待读取的备份文件。
   * @param {boolean} isZip 是否为 ZIP 数据包。
   * @returns {Promise<void>} 导入结束或已显示重复提示。
   */
  const processWardrobeImportFile = async (file, isZip) => {
    if (!file || !ioDialog.open) return;
    const finishOperation = beginWardrobeOperation(ioDialog, '正在读取备份…');
    if (!finishOperation) return;
    let prepared;
    try {
      const text = isZip ? await readWardrobeZip(file) : await file.text();
      if (listeners.signal.aborted) return;
      const backup = parseWardrobeBackup(JSON.parse(text.replace(/^\uFEFF/, '')));
      // 全部拒绝时保留对话框并显示解析错误，避免提交一个空衣柜后提示导入完成。
      if (backup.report.invalidItems && !backup.items.length) {
        const firstIssue = backup.report.issues.find(issue => issue.startsWith('单品第 '));
        throw Error(`导入失败，${backup.report.invalidItems} 件服饰未通过格式校验。${firstIssue}`);
      }
      const current = currentBackupState();
      const preview = previewWardrobeImport(backup, current);
      const duplicates = await findDuplicateGarments(backup, current, preview.destinations);
      if (!listeners.signal.aborted) prepared = { backup, preview, duplicates };
    } catch (error) {
      if (ioDialog.open) showModalError(ioDialog, error.message || '无法读取备份文件。');
    } finally {
      finishOperation();
    }
    if (!prepared) return;
    pendingImport = prepared;
    clearModalToast(ioDialog);
    if (!prepared.duplicates.size) {
      await applyWardrobeImport();
      return;
    }
    const { title, sameContent } = prepared.duplicates.values().next().value;
    const reason = sameContent ? '的名称、描述和图片相同。' : '与本地服装使用同一单品 ID。';
    const dupTitle = $('importDuplicateTitle');
    if (dupTitle) dupTitle.textContent = `发现 ${prepared.duplicates.size} 件重复服饰`;
    $('importDuplicateMessage').textContent = `「${title}」${reason}此选择将应用于本次所有重复项。`;
    showIOPage('duplicates');
  };

  /**
   * 处理文件选择框传入的 JSON 或 ZIP 备份文件。
   * @param {Event} event JSON 或 ZIP 文件选择事件。
   * @returns {Promise<void>} 导入结束或已显示重复提示。
   */
  const prepareWardrobeImport = async event => {
    const file = event.target.files[0];
    event.target.value = '';
    await processWardrobeImportFile(file, event.target === zipImportFile);
  };
  jsonImportFile.addEventListener('change', prepareWardrobeImport, listenerOptions);
  zipImportFile.addEventListener('change', prepareWardrobeImport, listenerOptions);

  // 为导入区绑定文件拖放，支持直接拖入 .json 或 .zip 备份包。
  ioDropzone?.addEventListener('dragover', event => {
    if (!event.dataTransfer?.types?.includes('Files')) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    ioDropzone.classList.add('dragover');
  }, listenerOptions);
  ioDropzone?.addEventListener('dragleave', event => {
    if (!ioDropzone.contains(event.relatedTarget)) ioDropzone.classList.remove('dragover');
  }, listenerOptions);
  ioDropzone?.addEventListener('drop', event => {
    ioDropzone.classList.remove('dragover');
    const file = event.dataTransfer?.files?.[0];
    if (!file) return;
    event.preventDefault();
    const isZip = /\.zip$/i.test(file.name) || file.type === 'application/zip' || file.type === 'application/x-zip-compressed';
    const isJson = /\.json$/i.test(file.name) || file.type === 'application/json';
    if (!isZip && !isJson) {
      showModalError(ioDialog, '请选择 .json 或 .zip 格式的衣柜备份文件。');
      return;
    }
    void processWardrobeImportFile(file, isZip);
  }, listenerOptions);

  /** 把备份结构、异常值和实际恢复数量整理成可复制的完整文本。 */
  const formatImportReport = (report, extraTopLevel) => {
    const invalidItems = report.invalidItems ? `（其中格式错误 ${report.invalidItems} 件）` : '';
    const lines = [
      `新增 ${report.added} 件 · 更新 ${report.updated} 件 · 跳过 ${report.skipped} 件${invalidItems}`,
      `本地独有、未被备份包含：${report.localOnly} 件`,
      `新增组合：${report.groups} 个`,
    ];
    if (report.unknownItems.size) lines.push(`单品未知字段：${[...report.unknownItems].join('、')}`);
    if (Object.keys(extraTopLevel).length) lines.push(`备份中的未知顶层字段：${Object.keys(extraTopLevel).join('、')}`);
    if (report.enums.length) lines.push('异常枚举值', ...report.enums);
    if (report.migrations.length) lines.push('迁移记录', ...report.migrations);
    if (report.issues.length) lines.push('跳过项与其他说明', ...report.issues);
    return lines.join('\n');
  };

  /**
   * 将备份写入实际目标衣柜，成功后关闭弹窗并在主面板提示结果。
   * @param {'skip'|'overwrite'|'copy'} [choice] 整批重复服装的处理方式。
   * @returns {Promise<void>} 本次备份导入流程结束。
   */
  const applyWardrobeImport = async choice => {
    if (!pendingImport || wardrobeOperationDialog) return;
    const created = [], retiredImages = [];
    let report, finishOperation;
    try {
      const { backup, preview, duplicates } = pendingImport;
      const current = currentBackupState();
      const staged = planWardrobeImport(backup, current, preview, duplicates, choice);
      if (staged.accepted.some(({ images }) => images.size)) {
        finishOperation = beginWardrobeOperation(ioDialog, '正在上传备份图片…');
      }
      for (const { item, images } of staged.accepted) {
        const folder = staged.wards.get(item.wardrobeId)?.name;
        const previous = current.items.get(item.id);
        for (const [index, [key]] of ITEM_IMAGE_FIELDS.entries()) {
          const blob = images.get(key);
          if (blob) {
            item[key] = await storeImageToServer(folder, index === 0 ? 'front' : 'back', blob);
            created.push(item[key]);
            delete item.extra[index === 0 ? 'frontUrl' : 'backUrl'];
          }
          if (previous?.[key] && previous[key] !== item[key]) retiredImages.push(previous[key]);
        }
      }
      const nextSettings = { ...settings, extraTopLevel: staged.extraTopLevel };
      const changes = {
        wardrobes: [...staged.wards.values()],
        wardrobeGroups: [...staged.groups.values()], nextSettings, nextWearSlots: staged.nextWearSlots, retiredImages,
        keepPlaceholder: defaultWardrobeIsPlaceholder && !staged.accepted.length && !staged.report.groups
          && !preview.replacePlaceholder,
      };
      const submitted = itemStore.replaceItems(staged.items, {
        dialog: ioDialog, changes, type: 'scope',
        /** 回填与库存一同提交的衣柜及设置，再让订阅按新范围渲染。 */
        onCommit: () => {
          WARDROBES.clear();
          for (const [id, wardrobe] of staged.wards) WARDROBES.set(id, wardrobe);
          WARDROBE_GROUPS.clear();
          for (const [id, group] of staged.groups) WARDROBE_GROUPS.set(id, group);
          settings = nextSettings;
          wearSlots = staged.nextWearSlots;
          if (!WARDROBES.has(wardrobeScope) && !WARDROBE_GROUPS.has(wardrobeScope)) wardrobeScope = getDefaultWardrobeId();
          renderWardrobeOptions();
        },
      });
      if (!submitted) return;
      created.length = 0;
      report = formatImportReport(staged.report, backup.extraTopLevel);
    } catch (error) {
      console.warn('[甄心甄意·衣柜] 备份导入失败', error);
      if (ioDialog.open) showModalError(ioDialog, '无法写入备份图片，原衣柜数据已保留。');
      return;
    } finally {
      void deleteServerImages(created);
      finishOperation?.();
    }
    closeModal(ioDialog);
    showPanelNotice('导入完成 · ' + report.split('\n', 1)[0]);
    console.info('[甄心甄意·衣柜] 导入结果\n' + report);
  };

  /**
   * 下载所选格式的数据包，生成失败时让调用方保留当前弹窗供重试。
   * @param {object} backup 已准备好的备份数据。
   * @param {'json'|'zip'} format 用户选择的导出格式。
   * @returns {Promise<boolean>} 是否已发起下载。
   */
  const downloadWardrobeBackup = async (backup, format) => {
    try {
      const blob = await createWardrobeBackupBlob(backup, format);
      if (listeners.signal.aborted) return false;
      const link = PD.createElement('a');
      const url = P.URL.createObjectURL(blob);
      link.href = url;
      link.download = `wardrobe-items-${new Date().toISOString().replaceAll(':', '-')}.${format}`;
      try {
        link.click();
      } finally {
        P.setTimeout(() => P.URL.revokeObjectURL(url), 0);
      }
      return true;
    } catch (error) {
      console.warn('[甄心甄意·衣柜] 备份文件生成失败', error);
      if (ioDialog.open) showModalError(ioDialog, '无法生成备份文件，请重试。');
      return false;
    }
  };

  /**
   * 锁住导出窗口并仅为匹配的服饰读取图片，缺图时解锁后显示清单供用户确认。
   * @param {'json'|'zip'} format 用户选择的导出格式。
   * @returns {Promise<void>} 已下载备份或已展示缺图清单。
   */
  const prepareWardrobeExport = async format => {
    const filters = readBackupFilters();
    const current = currentBackupState();
    const items = selectWardrobeExportItems(current.items.values(), filters);
    if (!filters.wardrobeIds.size || (!items.length && (filters.categories.size || filters.parts.size))) return;
    const compress = $('backupCompressImages').checked;
    const finishOperation = beginWardrobeOperation(ioDialog, '正在导出衣柜…');
    if (!finishOperation) return;
    clearModalToast(ioDialog);
    try {
      const missing = [];
      const backup = planWardrobeExport(current, filters.wardrobeIds, items);
      for (const [index, item] of items.entries()) {
        const record = backup.items[index];
        for (const [key, side] of ITEM_IMAGE_FIELDS) {
          if (!item[key]) continue;
          if (listeners.signal.aborted) return;
          try {
            record[key] = await readBackupImage(item[key], compress);
          } catch {
            // 读取失败与找不到引用都需要显式确认，导出中的文字字段照常保留。
          }
          if (!record[key]) missing.push(`「${item.title || '未命名服饰'}」(${item.id}) · ${side}`);
        }
      }
      if (listeners.signal.aborted) return;
      if (missing.length) {
        pendingExport = { backup, format };
        const missingTitle = $('missingImageTitle');
        if (missingTitle) missingTitle.textContent = `${missing.length} 张图片无法读取`;
        $('missingImageSummary').innerHTML = missing.map(entry => `<li>${escapeHTML(entry)}</li>`).join('');
      } else await downloadWardrobeBackup(backup, format);
    } catch (error) {
      console.warn('[甄心甄意·衣柜] 备份导出失败', error);
      if (ioDialog.open) showModalError(ioDialog, '无法生成备份文件，请重试。');
    } finally {
      finishOperation();
    }
    if (pendingExport) showIOPage('missing');
  };

  /** @returns {Promise<void>} 按原格式下载缺图留空的备份，成功后回到原筛选。 */
  const exportWithMissingImages = async () => {
    if (!pendingExport) return;
    const finishOperation = beginWardrobeOperation(ioDialog, '正在导出衣柜…');
    if (!finishOperation) return;
    const { backup, format } = pendingExport;
    let downloaded;
    try {
      downloaded = await downloadWardrobeBackup(backup, format);
    } finally {
      finishOperation();
    }
    if (downloaded) resetBackupPanel();
  };

  applySettings();

  /**
   * 绑定共用标签交互，标签列表由调用方提供，以便编辑当前服饰或新增表单草稿。
   * @param {string} inputId 常驻新增输入框的 ID。
   * @param {() => string[]} readTags 读取当前可编辑的标签列表。
   * @param {{prefix?: string, emptyLabel?: string, onChange?: (tags: string[]) => void}} [options] 显示前缀、空状态及外部同步方式。
   * @returns {{render: () => void, commit: () => void, readPending: () => string}} 重绘、提交和读取待提交标签的操作。
   */
  const createTagEditor = (inputId, readTags, { prefix = '#', emptyLabel = '', onChange } = {}) => {
    const addInput = $(inputId);
    const editor = addInput.parentElement;
    const list = addInput.previousElementSibling;

    /**
     * 重绘标签列表，保留常驻输入框与焦点；全部状态没有编辑操作。
     * @returns {void}
     */
    const render = () => {
      const tags = readTags();
      list.innerHTML = tags.map((tag, index) => {
        const label = escapeHTML(tag);
        return `<span class="chip tag-chip" data-tag-index="${index}">
          <button type="button" class="tag-name" data-tag-action="edit" aria-label="编辑标签 ${label}">${prefix}${label}</button>
          <input type="text" class="tag-edit" aria-label="编辑标签 ${label}" autocomplete="off" hidden>
          <button type="button" data-tag-action="remove" aria-label="移除标签 ${label}" title="移除标签">${icon('x', 10)}</button>
        </span>`;
      }).join('') || (emptyLabel ? `<span class="chip all-chip">${emptyLabel}</span>` : '');
    };

    /**
     * 读取标签文本，允许用户粘贴带显示前缀的标签。
     * @param {HTMLInputElement} input 用户正在编辑的输入框。
     * @returns {string} 去除显示前缀和首尾空白的文本。
     */
    const readValue = input => {
      const value = input.value.trim();
      return value.startsWith(prefix) ? value.slice(prefix.length).trimStart() : value;
    };

    /**
     * 提交常驻输入，供回车和新增服饰表单的保存按钮共用。
     * @returns {void}
     */
    const commit = () => {
      const tags = readTags();
      const value = readValue(addInput);
      if (value && !tags.includes(value)) {
        tags.push(value);
        render();
        onChange?.(tags);
      }
      addInput.value = '';
    };

    /**
     * 结束行内编辑并恢复原按钮，未提交的文本不进入数据。
     * @param {HTMLInputElement} input 行内编辑框。
     * @returns {void}
     */
    const cancelEdit = input => {
      input.previousElementSibling.classList.remove('is-editing');
      input.hidden = true;
    };

    /**
     * 打开行内编辑或移除标签，移除后将焦点交给相邻标签或新增输入框。
     * @param {MouseEvent} event 编辑区内的点击事件。
     * @returns {void}
     */
    editor.addEventListener('click', event => {
      const button = event.target.closest('[data-tag-action]');
      if (!button) return;
      const tags = readTags();
      const index = Number(button.parentElement.dataset.tagIndex);
      if (button.dataset.tagAction === 'edit') {
        const input = button.nextElementSibling;
        input.value = tags[index];
        input.hidden = false;
        input.focus();
        button.classList.add('is-editing');
        input.select();
        return;
      }
      tags.splice(index, 1);
      render();
      onChange?.(tags);
      const neighbor = list.children[Math.min(index, tags.length - 1)];
      (neighbor?.firstElementChild ?? addInput).focus();
    }, listenerOptions);

    /**
     * 离开编辑框时取消草稿，保留原按钮节点以免打断紧接着的点击。
     * @param {FocusEvent} event 编辑区内的失焦事件。
     * @returns {void}
     */
    editor.addEventListener('focusout', event => {
      if (event.target.matches('.tag-edit')) cancelEdit(event.target);
    }, listenerOptions);

    /**
     * 处理添加或改名的回车操作，并让取消编辑的 Esc 留在当前面板。
     * @param {KeyboardEvent} event 编辑区内的键盘事件。
     * @returns {void}
     */
    editor.addEventListener('keydown', event => {
      const input = event.target;
      if (!input.matches('input')) return;
      // 中文输入法确认候选时，部分浏览器会先报告组合结束，再发出键码 229。
      if (event.isComposing || event.keyCode === 229) return;
      if (input !== addInput && event.key === 'Escape') {
        event.preventDefault();
        cancelEdit(input);
        input.previousElementSibling.focus();
        return;
      }
      if (event.key !== 'Enter') return;
      // 新增服饰表单里的标签回车也只提交当前标签，避免直接保存整件服饰。
      event.preventDefault();
      if (input === addInput) {
        commit();
        return;
      }
      const tags = readTags();
      const value = readValue(input);
      if (!value || tags.includes(value)) {
        cancelEdit(input);
        input.previousElementSibling.focus();
        return;
      }
      const index = Number(input.parentElement.dataset.tagIndex);
      tags[index] = value;
      render();
      onChange?.(tags);
      list.children[index].firstElementChild.focus();
    }, listenerOptions);

    /**
     * 读取待提交标签，供保存流程先生成快照并保留屏幕上的原始输入。
     * @returns {string} 已清理显示前缀的标签。
     */
    const readPending = () => readValue(addInput);
    return { render, commit, readPending };
  };

  /** 返回当前草稿的服饰标签，更新时由详情重新计算未保存标记。 */
  const readInspectorTags = () => inspectorDraft.tags;
  /** 返回当前草稿中的绑定人物，标签编辑器与世界书页签共用该列表。 */
  const readBoundChars = () => inspectorDraft.world.boundChars;
  const inspectorTagEditor = createTagEditor('tagInput', readInspectorTags, { onChange: syncInspectorCollections });
  const charTagEditor = createTagEditor('charInput', readBoundChars, {
    prefix: '@', emptyLabel: '全部', onChange: syncInspectorCollections,
  });
  const addTags = [];

  /**
   * 获取手动新建表单的标签草稿，与详情中的标签独立编辑。
   * @returns {string[]} 新服装的标签。
   */
  const readAddTags = () => addTags;
  const addTagEditor = createTagEditor('addTags', readAddTags);

  const CLIPBOARD_IMAGE_EXTENSION = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/i;

  /**
   * 从本次用户发起的粘贴读取图片，优先使用剪贴板内的原始图像。
   * @param {DataTransfer} data 粘贴事件提供的剪贴板内容。
   * @returns {File|Blob|string|undefined} 本地图片、直链，或不属于图片的剪贴板。
   */
  const readClipboardImage = data => {
    for (const item of data.items) {
      if (item.kind !== 'file' || !item.type.startsWith('image/')) continue;
      const file = item.getAsFile();
      if (file?.size) return file;
    }
    const raw = data.getData('text/plain').trim();
    if (IMAGE_DATA.test(raw)) return decodeBackupImage(raw);
    if (isImageUrl(raw) && !/\s/.test(raw)) return raw;
    const uri = data.getData('text/uri-list').split(/\r?\n/).map(line => line.trim()).find(line => isImageUrl(line));
    return uri;
  };

  /**
   * 根据剪贴板内容给新卡片一个可修改的标题，过滤截图的通用文件名。
   * @param {File|Blob|string} source 剪贴板图片或链接。
   * @returns {string} 用于保存新单品的标题。
   */
  const clipboardImageTitle = source => {
    let name = typeof source === 'string' ? new P.URL(source).pathname.split('/').pop() : source.name ?? '';
    try {
      name = decodeURIComponent(name);
    } catch {
      // 文件名可能包含普通百分号，解码失败时直接保留原文。
    }
    const title = name.replace(CLIPBOARD_IMAGE_EXTENSION, '').trim();
    return title && !/^(?:image|clipboard)$/i.test(title) ? title : '粘贴的服饰';
  };

  /**
   * 将拖入或粘贴的图片放在当前视图，文件名只用于填充空白的新服饰标题。
   * @param {string} imageId 正面或背面缩略图的 ID。
   * @param {File|Blob|string} source 要暂存的图片或地址。
   * @returns {Promise<void>} 预览已更新或图片已被拒绝。
   */
  const stageTransferredInspectorImage = async (imageId, source) => {
    const draft = inspectorDraft;
    if (typeof source === 'string') stageInspectorImage(imageId, source);
    else if (!await stageLocalInspectorImage(imageId, source)) return;
    if (inspectorDraft !== draft) return;
    const title = $('inspTitle');
    if (inspectorDraft.isNew && !title.value.trim()) {
      title.value = clipboardImageTitle(source);
      syncInspectorDirty();
    }
  };

  /**
   * 在详情或放大预览中粘贴到当前视图，画廊上的粘贴仍可创建新卡片。
   * @param {ClipboardEvent} event 用户触发的粘贴事件。
   * @returns {void}
   */
  const pasteWardrobeImage = event => {
    if (!event.clipboardData || !panel.open || wardrobeOperationDialog || $('wsGallery').hidden) return;
    const modal = sh.querySelector('.backdrop[open]');
    if (modal && modal.id !== 'modalLightbox') return;
    const target = event.target;
    const media = target.closest('[data-image-side]');
    const title = $('inspTitle');
    const newTitle = inspectorDraft?.isNew && target === title && !title.value.trim();
    // 文字输入保留系统粘贴；只在图片区或空白的新建标题中接管图片内容。
    if (!media && !newTitle && (target.isContentEditable || target.closest('input,textarea,select'))) return;
    let source;
    try {
      source = readClipboardImage(event.clipboardData);
    } catch {
      showPanelNotice('剪贴板里的图片数据无法读取。');
      return;
    }
    if (!source) return;
    event.preventDefault();
    event.stopPropagation();

    if (inspectorDraft && (media || inspectorDraft.isNew)) {
      void stageTransferredInspectorImage(media?.dataset.imageSide ?? 'inspImgFront', source);
      return;
    }

    /**
     * 在选定衣柜保存剪贴板图片，再将焦点留在画廊或移动端返回按钮，方便继续粘贴。
     * @param {string} wardrobeId 新卡片实际存入的衣柜。
     * @returns {Promise<void>} 保存及焦点同步完成。
     */
    const saveClipboardItem = async wardrobeId => {
      startInspectorItem(wardrobeId);
      const { id } = inspectorDraft.item;
      title.value = clipboardImageTitle(source);
      stageInspectorImage('inspImgFront', source);
      if (!await saveInspector() || !panel.open) return;
      const focusTarget = narrowLayout.matches ? backButton : cardsById.get(id)?.querySelector('.cmeta-t');
      focusTarget?.focus();
    };
    leaveInspector(() => chooseWardrobeForPastedItem(saveClipboardItem));
  };

  panel.addEventListener('paste', pasteWardrobeImage, listenerOptions);

  /**
   * 只接管拖到详情图片区的文件，其他区域和文本拖拽保留原有行为。
   * @param {DragEvent} event 当前拖放事件。
   * @returns {string|undefined} 接收文件的正面或背面视图 ID。
   */
  const inspectorDropSide = event => {
    if (!inspectorDraft || wardrobeOperationDialog || !event.dataTransfer?.types.includes('Files')) return;
    return event.target.closest('[data-image-side]')?.dataset.imageSide;
  };

  /**
   * 允许在图片视图及下方提示区放下文件，浏览器此时尚未开放文件读取。
   * @param {DragEvent} event 文件拖过视图的事件。
   * @returns {void}
   */
  panel.addEventListener('dragover', event => {
    if (!inspectorDropSide(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  }, listenerOptions);

  /**
   * 在放下文件后读取原图并暂存，最终保存仍使用统一的图片格式校验。
   * @param {DragEvent} event 文件放下事件。
   * @returns {void}
   */
  panel.addEventListener('drop', event => {
    const imageId = inspectorDropSide(event);
    if (!imageId) return;
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files[0];
    if (file?.size) void stageTransferredInspectorImage(imageId, file);
  }, listenerOptions);
  /**
   * 共享一个捕获监听处理已保存图片和预览的加载失败，避免每次重绘给卡片绑定监听。
   * @param {Event} event 图片加载失败事件。
   * @returns {void}
   */
  sh.addEventListener('error', event => {
    const image = event.target;
    if (!image.matches?.('img[data-image-fallback-id]')) return;
    const { imageFallbackId, view = '正面视图' } = image.dataset;
    delete image.dataset.imageFallbackId;
    image.src = placeholder(imageFallbackId, view);
  }, { ...listenerOptions, capture: true });

  /**
   * 文件读写期间挡住点击和表单提交，防止直接监听器启动重复操作。
   * @param {Event} event 尝试触发的操作。
   * @returns {void}
   */
  const blockBusyWardrobeAction = event => {
    if (!wardrobeOperationDialog) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  };
  sh.addEventListener('click', blockBusyWardrobeAction, { ...listenerOptions, capture: true });
  sh.addEventListener('submit', blockBusyWardrobeAction, { ...listenerOptions, capture: true });

  /**
   * 处理 Shadow DOM 内的点击，统一路由页面切换和现有衣柜操作。
   * @param {MouseEvent} e 衣柜控件触发的点击。
   * @returns {void}
   */
  sh.addEventListener('click', e => {
    if (e.target.matches?.('.backdrop')) return closeModal(e.target);
    const el = e.target.closest('[data-ui]');
    if (!el) return;
    const act = el.dataset.ui;

    if (act === 'fab-toggle-plugin') {
      setPluginEnabled(!pluginEnabled);
      return;
    }
    if (act === 'fab-open-wardrobe') {
      open(fabBall);
      return;
    }
    if (MODAL_MAP[act]) {
      e.stopPropagation();
      openModal(MODAL_MAP[act]);
      if (act === 'open-combine-modal') renderCombineList();
      return;
    }

    // 详情独立于当前结果，筛掉卡片后仍可收藏、保存和删除该单品。
    const curItem = ITEMS_BY_ID.get(activeItemId);

    switch (act) {
      case 'close':
        requestClosePanel();
        break;
      case 'close-modals':
        closeModal(el.closest('dialog'));
        break;
      case 'dismiss-toast': {
        const dialog = el.closest('.backdrop');
        dialog.querySelector('.modal-h [data-ui="close-modals"]').focus({ preventScroll: true });
        clearModalToast(dialog);
        break;
      }
      case 'save-settings':
        void saveSettings();
        break;
      case 'reset-fab-image':
        resetFabImage();
        break;
      case 'open-wardrobe-mgr':
        leaveInspector(openWardrobeManager);
        break;
      case 'open-cat-mgr':
        openCategoryManager();
        break;
      case 'open-add-modal':
        leaveInspector(openAddOutfit);
        break;
      case 'open-io':
        leaveInspector(openBackupPanel);
        break;
      case 'io-tab':
        switchIOTab(el.dataset.ioTab);
        break;
      case 'io-reset-filter':
        resetBackupFilterGroup(el.dataset.filter);
        break;
      case 'choose-wardrobe-json':
        jsonImportFile.click();
        break;
      case 'choose-wardrobe-zip':
        zipImportFile.click();
        break;
      case 'export-wardrobe-json':
      case 'export-wardrobe-zip':
        void prepareWardrobeExport(act === 'export-wardrobe-zip' ? 'zip' : 'json');
        break;
      case 'apply-wardrobe-import':
        void applyWardrobeImport(el.dataset.duplicateChoice);
        break;
      case 'export-with-missing-images':
        void exportWithMissingImages();
        break;
      case 'io-home':
        resetBackupPanel();
        break;
      case 'insp-restore':
        restoreInspector();
        break;
      case 'insp-save':
        void saveInspector();
        break;
      case 'insp-save-leave':
      case 'insp-discard-leave':
        void finishInspectorLeave(act === 'insp-save-leave');
        break;
      case 'insp-favorite':
        if (curItem && !inspectorDraft?.isNew) applyItemShortcut([curItem.id]);
        break;
      case 'open-batch-move':
        if (batchIds.size) {
          leaveInspector(() => {
            fillWardrobeOptions($('batchWardrobe'), WARDROBES.values(), '请选择目标衣柜');
            openModal('modalBatchMove');
          });
        }
        break;
      case 'wardrobe-rename':
      case 'wardrobe-cancel-rename':
        setWardrobeEditor(el.closest('.wardrobe-row'), act === 'wardrobe-rename');
        break;
      case 'wardrobe-view':
        selectWardrobeScope(el.closest('.wardrobe-row').dataset.wardrobeId);
        closeModal();
        wardrobeSelect.focus();
        break;
      case 'wardrobe-delete':
        openWardrobeDelete(el);
        break;
      case 'wardrobe-delete-confirm':
        deleteWardrobe();
        break;
      case 'wardrobe-group-new':
        openWardrobeGroupEditor();
        break;
      case 'wardrobe-mgr-tab':
        switchWardrobeManagerTab(el.dataset.wmTab);
        break;
      case 'wardrobe-mgr-goto-wardrobes':
        switchWardrobeManagerTab('wardrobes');
        createName.focus();
        break;
      case 'wardrobe-group-cancel':
        closeWardrobeGroupEditor();
        break;
      case 'wardrobe-group-edit':
        openWardrobeGroupEditor(WARDROBE_GROUPS.get(el.closest('.wardrobe-row').dataset.groupId));
        break;
      case 'wardrobe-group-view':
        selectWardrobeScope(el.closest('.wardrobe-row').dataset.groupId);
        closeModal();
        wardrobeSelect.focus();
        break;
      case 'wardrobe-group-delete': {
        const { groupId } = el.closest('.wardrobe-row').dataset;
        if (saveWardrobeGroup(groupId)) {
          if (wardrobeGroupForm.dataset.groupId === groupId) closeWardrobeGroupEditor();
          else wardrobeDialog.querySelector('[data-ui="wardrobe-group-new"]').focus();
          showModalToast(wardrobeDialog, '组合已删除。', 'success');
        }
        break;
      }
      case 'open-item-delete':
        if (curItem && !inspectorDraft?.isNew) leaveInspector(() => openDelete(new Set([curItem.id]), true));
        break;
      case 'open-batch-delete':
        leaveInspector(() => openDelete(batchIds));
        break;
      case 'delete-items':
        deleteItems();
        break;
      case 'switch-ws':
        if (el.getAttribute('aria-pressed') !== 'true') leaveInspector(() => switchWorkspace(el));
        break;

      case 'matrix-jump-preview':
        $('matrixPreviewTitle').focus();
        break;
      case 'matrix-new-draft':
        if (hasMatrixDraft()) openModal('modalMatrixNewDraft');
        else startMatrixDraft();
        break;
      case 'matrix-confirm-new-draft':
        closeModal($('modalMatrixNewDraft'));
        startMatrixDraft();
        break;
      case 'matrix-reset-defaults':
        requestDefaultMatrixSlots();
        break;
      case 'matrix-confirm-defaults':
        closeModal($('modalMatrixResetDefaults'));
        restoreDefaultMatrixSlots();
        break;
      case 'matrix-name-slot':
        openMatrixSlotName(el.dataset.slotId);
        break;
      case 'matrix-remove-slot': {
        const slotId = matrixSlotNameForm.dataset.slotId;
        SLOTS_BY_ID.delete(slotId);
        closeModal($('modalMatrixSlotName'));
        renderMatrixUI();
        $('matrixAddSlot').focus();
        break;
      }
      case 'matrix-tab':
        switchPane(el, MATRIX_TABS, '.insp-tab');
        break;
      case 'matrix-save':
        openMatrixSave();
        break;
      case 'matrix-open-outfit': {
        const item = el.dataset.id ? scopedItems.get(el.dataset.id) : curItem;
        if (getItemOutfit(item)) openSavedOutfit(item);
        break;
      }
      case 'matrix-delete-outfit': {
        const id = el.dataset.id ?? matrixOutfitId;
        if (id) openDelete(new Set([id]));
        break;
      }
      case 'workshop-generate':
        showPanelNotice('一键生成尚未接入，可手动填写下方结果。');
        break;
      case 'workshop-description': {
        const isMatrix = el.dataset.prefix === 'matrix';
        const source = $(`${el.dataset.prefix}AIDescription`);
        const description = source.value.trim();
        if (description) {
          const target = isMatrix ? matrixDescription : $('inspDesc');
          target.value = description;
          if (isMatrix) matrixDescriptionEdited = true;
          else syncInspectorDirty();
          showPanelNotice('已更新主描述。');
        } else {
          source.focus();
          showPanelNotice('请输入世界书描写。');
        }
        break;
      }
      case 'copy-field':
        copyField($(el.dataset.field));
        break;

      // 槽位选衣
      case 'matrix-slot':
        openSlotPicker(el.dataset.slotId);
        break;
      case 'slot-quick-clear': {
        e.stopPropagation();
        const slot = SLOTS_BY_ID.get(el.dataset.slotId);
        if (slot) {
          slot.itemId = null;
          renderMatrixUI();
          focusMatrixSlot(slot.id);
        }
        break;
      }
      case 'matrix-clear-all':
        for (const slot of SLOTS_BY_ID.values()) slot.itemId = null;
        renderMatrixUI();
        break;
      case 'picker-owner':
        pickerFilterOwner = el.dataset.owner;
        activateWithin(el);
        renderSlotPickerGrid();
        break;
      case 'picker-cat':
        pickerFilterCat = el.dataset.cat;
        activateWithin(el);
        renderSlotPickerGrid();
        break;
      case 'picker-select-item':
      case 'slot-unequip-current': {
        const slot = SLOTS_BY_ID.get(currentSlotId);
        if (slot) {
          slot.itemId = act === 'picker-select-item' ? el.dataset.itemId : null;
          closeModal();
          renderMatrixUI();
          focusMatrixSlot(slot.id);
        }
        break;
      }
      case 'slot-to-add-new':
        closeModal();
        openAddOutfit();
        break;
      case 'view-mode':
        setGalleryViewMode(el.dataset.mode);
        break;
      case 'insp-tab':
        switchPane(el, INSPECTOR_TABS, '.insp-tab');
        break;
      case 'toggle-wb-enable':
        if (inspectorDraft) toggleInspectorWorldbook();
        break;
      case 'toggle-fab-visible':
      case 'toggle-blur-r18':
      case 'toggle-show-tags':
        if (el.hasAttribute('aria-invalid')) clearModalToast(settingsDialog);
        setSettingSwitch(el, !el.classList.contains('on'));
        if (act === 'toggle-fab-visible') previewFabSize();
        else previewPrivacyDisplay();
        break;
      case 'choose-inspector-image':
        $(`${el.dataset.imageId}File`).click();
        break;
      case 'remove-inspector-image':
        stageInspectorImage(el.dataset.imageId, null);
        break;
      case 'open-lightbox': {
        const { imageId } = el.dataset;
        $('modalLightbox').dataset.imageSide = imageId;
        syncImageLightbox($(imageId), $('inspTitle').value);
        openModal('modalLightbox');
        break;
      }
      case 'toggle-batch-mode': {
        const on = gwrap.classList.toggle('batch-mode');
        gwrapBar.hidden = !on;
        const trigger = $('btnToggleBatch');
        trigger.classList.toggle('on', on);
        trigger.setAttribute('aria-pressed', String(on));
        if (!on) setBatchSelection(false);
        break;
      }
      case 'card-check':
        e.stopPropagation();
        toggleBatchItem(el.closest('.card').dataset.id);
        break;
      case 'batch-select-all':
      case 'batch-clear':
        setBatchSelection(act === 'batch-select-all');
        break;
      case 'batch-owner-user':
      case 'batch-owner-char':
        applyItemShortcut(batchIds, act.endsWith('-user') ? 'user' : 'char');
        break;
      case 'batch-fav':
        applyItemShortcut(batchIds);
        break;
      case 'toggle-fav':
      case 'card-owner-user':
      case 'card-owner-char': {
        e.stopPropagation();
        const target = act === 'toggle-fav' ? undefined : act.endsWith('-user') ? 'user' : 'char';
        applyItemShortcut([el.closest('.card').dataset.id], target);
        break;
      }
      case 'combine-pick':
        el.classList.toggle('on');
        syncCombineCount();
        break;
      case 'cfg-tab':
        clearModalToast(settingsDialog);
        switchSettingsPane(el);
        break;
      case 'role-description-tab':
        // 只切换可见的编辑器，切回时保留同一次打开弹窗内的输入。
        switchPane(el, ROLE_DESCRIPTION_TABS, '.role-description-tab');
        break;
      case 'preset-description-tab':
        switchPane(el, PRESET_DESCRIPTION_TABS, '.preset-description-tab');
        break;
      case 'card':
        if (gwrap.classList.contains('batch-mode')) {
          toggleBatchItem(el.dataset.id);
          break;
        }
        {
          const id = el.dataset.id;
          /** 打开卡片详情，并让窄屏用户可以用返回按钮回到卡片。 */
          const showDetail = () => {
            selectCard(id);
            detailTrigger = cardsById.get(id)?.querySelector('.cmeta-t');
            panel.classList.add('detail-open');
            if (narrowLayout.matches) backButton.focus();
          };
          if (inspectorDraft?.item.id === id) showDetail();
          else leaveInspector(showDetail);
        }
        break;
      case 'close-detail':
        leaveInspector(closeDetail);
        break;
      case 'owner-tab':
        selectGalleryOwner(el.dataset.owner);
        break;
      case 'gallery-quick':
      case 'gallery-category':
      case 'gallery-part':
      case 'gallery-rating':
      case 'gallery-clear':
      case 'tag-filter':
        applyGalleryFilter(el);
        break;
      case 'nav':
      case 'seg':
        activateWithin(el, `[data-ui="${act}"]`);
        break;
      case 'rp':
        setRatingPicker(el.parentElement, ratingFromOption(el.dataset.rating));
        if (inspectorRating.contains(el)) {
          $('inspUnknownRating').textContent = '';
          syncInspectorDirty();
        }
        break;
    }
  }, listenerOptions);

  /** 响应 Esc，正在处理数据时保持界面打开。 */
  sh.addEventListener('cancel', event => {
    event.preventDefault();
    if (wardrobeOperationDialog) return;
    if (event.target !== panel) closeModal(event.target);
    else if (narrowLayout.matches && !$('wsGallery').hidden && panel.classList.contains('detail-open')) leaveInspector(closeDetail);
    else requestClosePanel();
  }, { ...listenerOptions, capture: true });

  /**
   * 打开衣柜并在首次打开时填充画廊，记录关闭时应归还焦点的入口。
   * @param {Element} [trigger] 打开衣柜的触发控件。
   * @returns {void}
   */
  function open(trigger = sh.activeElement ?? PD.activeElement) {
    if (panel.open) return;
    if (trigger === fabBall) setFabMenu(false);
    panelTrigger = trigger;
    overlay.hidden = false;
    panel.showModal();
    closePanelButton.focus();
    if (!pluginEnabled) showPanelNotice('衣柜插件已关闭');
    // 原生模态框先完成聚焦，再填充卡片，避免聚焦阶段同步布局整座画廊。
    if (!galleryCounts) {
      renderWardrobeOptions();
      refreshWardrobeView(true);
    }
  }

  /** 复用面板提示告知提交、复制或校验结果，新消息覆盖原来的计时。 */
  function showPanelNotice(message) {
    clearPanelNotice();
    panelOpenNotice.textContent = message;
    panelNoticeTimer = setTimeout(clearPanelNotice, 3500);
  }

  /** 自动消失、关闭面板或开启插件时清除提示，避免影响下次打开。 */
  function clearPanelNotice() {
    clearTimeout(panelNoticeTimer);
    panelNoticeTimer = undefined;
    panelOpenNotice.textContent = '';
  }

  /** 用户关闭面板时保护草稿和正在处理的文件，脚本卸载则直接释放资源。 */
  function requestClosePanel() {
    if (panel.open && !wardrobeOperationDialog) leaveInspector(close);
  }

  /** 关闭面板与子弹窗，清除本地图片预览，再将焦点归还可用的入口。 */
  function close() {
    if (!panel.open) return;
    cancelGallerySearch();
    gallerySearch.value = criteria.query;
    clearPanelNotice();
    if (wardrobeDeleteDialog.open) closeModal(wardrobeDeleteDialog);
    closeModal();
    clearInspectorImagePreviews();
    panel.close();
    overlay.hidden = true;
    if (panelTrigger?.isConnected) panelTrigger.focus();
  }

  // 魔法棒菜单
  let menuItem, menuTimer;

  /** 插件启用期间，酒馆扩展菜单出现或重建时挂载当前实例的入口。 */
  const ensureMenuItem = () => {
    if (!pluginEnabled) return;
    const menu = PD.querySelector('#extensionsMenu');
    if (!menu || PD.getElementById('wardrobe-menu-item')) return;
    if (!menuItem) {
      // 使用与酒馆扩展菜单一致的 div 结构，避免原生 button 默认灰底边框破坏主题配色。
      menuItem = PD.createElement('div');
      menuItem.id = 'wardrobe-menu-item';
      menuItem.className = 'list-group-item flex-container flexGap5 interactable';
      menuItem.setAttribute('role', 'button');
      menuItem.tabIndex = 0;
      menuItem.innerHTML = '<div class="fa-fw fa-solid fa-shirt extensionsMenuExtensionButton" aria-hidden="true"></div><span>衣柜面板</span>';
      /** 记住酒馆菜单入口，让点击或键盘激活后的焦点都能恢复。 */
      menuItem.addEventListener('click', () => open(menuItem), listenerOptions);
      menuItem.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        open(menuItem);
      }, listenerOptions);
    }
    menu.appendChild(menuItem);
  };

  /** 同步悬浮球状态和酒馆扩展菜单。关闭时停止入口轮询，悬浮球仍可打开衣柜。 */
  const applyPluginEnabled = () => {
    $('fabDot').classList.toggle('off', !pluginEnabled);
    const badge = $('fabPluginState');
    badge.textContent = pluginEnabled ? '已开启' : '已关闭';
    badge.classList.toggle('off', !pluginEnabled);
    fabMenu.querySelector('[data-ui="fab-toggle-plugin"]').setAttribute('aria-pressed', String(pluginEnabled));
    if (pluginEnabled) {
      clearPanelNotice();
      ensureMenuItem();
      menuTimer ??= setInterval(ensureMenuItem, 2000);
    } else {
      clearInterval(menuTimer);
      menuTimer = undefined;
      menuItem?.remove();
    }
  };

  /** 应用指定启停状态并尝试保存，存储不可用时仍让本页的开关生效。 */
  const setPluginEnabled = enabled => {
    pluginEnabled = enabled;
    applyPluginEnabled();
    try {
      P.localStorage.setItem(ENABLED_KEY, String(enabled));
      $('fabPluginError').hidden = true;
    } catch {
      $('fabPluginError').hidden = false;
    }
  };

  /**
   * 释放本实例的计时器、监听、临时图片和宿主节点。
   * @returns {void}
   */
  const dispose = () => {
    clearInterval(menuTimer);
    cancelGallerySearch();
    stopInventorySubscription();
    clearInspectorDraft();
    close();
    listeners.abort();
    clearFabImagePreview();
    menuItem?.remove();
    host.remove();
    if (P.WardrobePanel === api) delete P.WardrobePanel;
  };

  const api = { open, close: requestClosePanel };
  applyPluginEnabled();
  host.addEventListener('wardrobe:dispose', dispose, listenerOptions);
  /** 根据页面离开事件清理插件。进入后退缓存时保留实例，因为恢复页面时脚本不会再次执行。 */
  window.addEventListener('pagehide', event => {
    if (!event.persisted) dispose();
  }, listenerOptions);
  P.WardrobePanel = api;
  void cleanRetiredImagesOnPageOpen();
  console.info('[甄心甄意·衣柜] 已加载');
})();
