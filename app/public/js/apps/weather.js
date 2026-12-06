import { state } from "../core/store.js";
import { META } from "../data/story.js";
import { icon } from "../ui/icons.js";
import { formatDateCN, formatClock } from "../core/util.js";

function hourHTML(time, temp, text) {
  return `<div class="hour">
    <div>${time}</div>
    <div class="hour-icon">${icon("cloud")}</div>
    <div class="hour-temp">${temp}°</div>
    <div style="font-size:9px;color:rgba(255,255,255,.4);margin-top:2px;">${text}</div>
  </div>`;
}

export const weatherApp = {
  id: "weather",
  name: "天气",
  theme: "dark",
  mount(host) {
    host.innerHTML = `<div class="weather-app">
      <div class="weather-hero">
        <div class="weather-city">${META.weather.city} · ${formatDateCN(state.t)} ${formatClock(state.t)} 更新</div>
        <div class="weather-temp">${META.weather.temp}°</div>
        <div class="weather-desc">${META.weather.text}</div>
        <div class="weather-range">最高 ${META.weather.high}° · 最低 ${META.weather.low}° · 体感 7°</div>
      </div>
      <div class="weather-hourly">
        ${hourHTML("23:00", 8, "雾")}
        ${hourHTML("00:00", 7, "雾")}
        ${hourHTML("01:00", 7, "雾")}
        ${hourHTML("02:00", 6, "雾")}
        ${hourHTML("03:00", 6, "阴")}
        ${hourHTML("04:00", 5, "阴")}
      </div>
      <div class="weather-detail-grid">
        <div class="weather-detail"><div class="wd-label">空气质量</div><div class="wd-value">良 · 62</div><div class="wd-sub">PM2.5 42 μg/m³</div></div>
        <div class="weather-detail"><div class="wd-label">湿度</div><div class="wd-value">86%</div><div class="wd-sub">较舒适</div></div>
        <div class="weather-detail"><div class="wd-label">风力</div><div class="wd-value">东北风 2级</div><div class="wd-sub">微风</div></div>
        <div class="weather-detail"><div class="wd-label">能见度</div><div class="wd-value">1.2 km</div><div class="wd-sub">有雾</div></div>
        <div class="weather-detail"><div class="wd-label">气压</div><div class="wd-value">1018 hPa</div><div class="wd-sub">平稳</div></div>
        <div class="weather-detail"><div class="wd-label">日出 / 日落</div><div class="wd-value">06:42 / 16:58</div><div class="wd-sub">昼短夜长</div></div>
      </div>
      <div class="weather-note">${META.weather.note}。<br>万寿区气象台 2025年11月21日 21:00 发布</div>
    </div>`;
  }
};
