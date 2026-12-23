import { migrateTree } from "../utils.js";
const treeData = [{"displayName":"SAP Privacy Statement","isMap":true,"children":[{"displayName":"Effective Date: January 1, 2027 (TEST DOCUMENT - NOT A REAL STATEMENT)","url":"contents/privacy-statements/topics/ps-test-0001/hero"},{"displayName":"Welcome","url":"contents/privacy-statements/topics/ps-test-0001/section-1"},{"displayName":"Summary","url":"contents/privacy-statements/topics/ps-test-0001/section-2"},{"displayName":"Detailed information","url":"contents/privacy-statements/topics/ps-test-0001/section-3"}],"_key":"GUID-45e627b5-6a04-42f8-86bc-2dcbe27be390-en","publishSubfolder":"privacy-statements"},{"displayName":"SAP Privacy Statement","isMap":true,"children":[{"displayName":"生效日期：2027年1月1日（测试文档 - 非真实声明）","url":"contents/privacy-statements/topics/ps-test-0001/hero"},{"displayName":"欢迎","url":"contents/privacy-statements/topics/ps-test-0001/section-1"},{"displayName":"摘要","url":"contents/privacy-statements/topics/ps-test-0001/section-2"},{"displayName":"详细信息","url":"contents/privacy-statements/topics/ps-test-0001/section-3"}],"_key":"GUID-e69c93d7-c197-4221-ab99-eed52c842c09-zhHYPHENcn","publishSubfolder":"privacy-statements"},{"displayName":"���رحبًا","isMap":true,"children":[{"displayName":"تاريخ السريان: 1 يناير 2027 (مستند اختبار - ليس بيانًا حقيقيًا)","url":"contents/privacy-statements/topics/ps-test-0001/hero"},{"displayName":"مرحبًا","url":"contents/privacy-statements/topics/ps-test-0001/section-1"},{"displayName":"ملخص","url":"contents/privacy-statements/topics/ps-test-0001/section-2"},{"displayName":"معلومات تفصيلية","url":"contents/privacy-statements/topics/ps-test-0001/section-3"}],"_key":"GUID-59030b5b-b6ff-4600-b398-5f82364f3ea7-arHYPHENae","publishSubfolder":"privacy-statements"},{"displayName":"SAP Privacy Statement","isMap":true,"children":[{"displayName":"Effective Date: January 1, 2026","url":"contents/privacy-statements/topics/ps-sapcom-0071/hero"},{"displayName":"Welcome!","url":"contents/privacy-statements/topics/ps-sapcom-0071/section-1"},{"displayName":"Summary","url":"contents/privacy-statements/topics/ps-sapcom-0071/section-2"},{"displayName":"SAP Privacy Statement","url":"contents/privacy-statements/topics/ps-sapcom-0071/section-3"}],"_key":"GUID-031b8ecf-752d-4e35-b6eb-3ccc87d23762-enHYPHENin","publishSubfolder":"privacy-statements"},{"displayName":"SAP Privacy Statement","isMap":true,"children":[{"displayName":"Effective Date: January 1, 2027 (TEST DOCUMENT - NOT A REAL STATEMENT)","url":"contents/privacy-statements/topics/err-test-14/hero"},{"displayName":"Welcome","url":"contents/privacy-statements/topics/err-test-14/section-1"},{"displayName":"Summary","url":"contents/privacy-statements/topics/err-test-14/section-2"},{"displayName":"Detailed information","url":"contents/privacy-statements/topics/err-test-14/section-3"}],"_key":"GUID-a4605606-1a82-4b29-9c06-6fe6659c7db0-en","publishSubfolder":"privacy-statements"},{"displayName":"SAP Privacy Statement","isMap":true,"children":[{"displayName":"生效日期：2026年9月21日","url":"contents/privacy-statements/topics/ps-sapcom-0038/hero"},{"displayName":"隐私声明","url":"contents/privacy-statements/topics/ps-sapcom-0038/section-1"}],"_key":"GUID-c49402d7-cf93-46d2-b6b4-2a275b2ac533-zhHYPHENcn","publishSubfolder":"privacy-statements"},{"displayName":"SAP Privacy Statement","isMap":true,"children":[{"displayName":"تاريخ السريان: 1 يناير 2026","url":"contents/privacy-statements/topics/ps-sapcom-0088/hero"},{"displayName":"مرحبًا!","url":"contents/privacy-statements/topics/ps-sapcom-0088/section-1"},{"displayName":"الملخص","url":"contents/privacy-statements/topics/ps-sapcom-0088/section-2"},{"displayName":"بيان خصوصية SAP","url":"contents/privacy-statements/topics/ps-sapcom-0088/section-3"}],"_key":"GUID-faa34295-cee8-4d5d-8de1-bf2dc930f060-arHYPHENae","publishSubfolder":"privacy-statements"},{"displayName":"SAP Privacy Statement","isMap":true,"children":[{"displayName":"Effective Date: January 1, 2026","url":"contents/privacy-statements/topics/ps-sapcom-0008/hero"},{"displayName":"Welcome!","url":"contents/privacy-statements/topics/ps-sapcom-0008/section-1"},{"displayName":"Summary","url":"contents/privacy-statements/topics/ps-sapcom-0008/section-2"},{"displayName":"SAP Privacy Statement","url":"contents/privacy-statements/topics/ps-sapcom-0008/section-3"}],"_key":"GUID-b9f0d5d2-8aa4-4302-8e32-09d5827dadf4-enHYPHENus","publishSubfolder":"privacy-statements"}]
const mapTitle = "sap-privacy-statements-eds-main"
const isDesktop = window.matchMedia("(min-width: 900px)");

function expandHeirarchy(element, root) {
  if (element === root) return;
  let parent = element.parentElement;
  parent.classList.remove("closed");
  expandHeirarchy(parent, root);
}

function expandSelection(parent) {
  let queryString = window.location.search;
  let params = new URLSearchParams(queryString);
  let id = params.get("expand");
  let element = document.getElementById(`sidenav-li-${id}`);
  if (!element) return;
  element.classList.add("selected");
  expandHeirarchy(element, parent);
  element.scrollIntoView();
}

function scrollSidenavSelectionToView() {
  const element = document.querySelector('.sidenav-list-item.selected')
  const sidenavContainer = document.getElementsByClassName("sidenav-container")[0];
  if(!element) return
  if (element.offsetTop < sidenavContainer.scrollTop || element.offsetTop + element.offsetHeight > sidenavContainer.scrollTop + sidenavContainer.clientHeight) {
    sidenavContainer.scrollTo({
      top: Math.max(element.offsetTop - 110, 0),
      behavior: 'smooth'
    });
  }
}



function addResizeBar() {
  const sidenavContainer = document.getElementsByClassName("sidenav-container")[0];
  const div = document.createElement("div");
  div.classList.add('sidenav-resize-bar');
  let isResizing = false
  div.addEventListener('mousedown', (evt) => {
    isResizing = true
    document.addEventListener('mousemove', function (event) {
      if (isResizing) {
        let newWidth = event.pageX - sidenavContainer.offsetLeft;
        sidenavContainer.style.width = `${newWidth}px`;
      }
    })
  })
  document.addEventListener('mouseup', function () {
    if (isResizing) {
      isResizing = false;
    }
  })
  sidenavContainer.insertAdjacentElement("afterend", div)
}

function addExpandCollapseButton() {
  const divWrapper = document.createElement("div");
  divWrapper.classList.add('title-close-wrapper')
  const titleSpan = document.createElement("span");
  titleSpan.classList.add('title-span')
  titleSpan.textContent = mapTitle
  const span = document.createElement("span");
  span.classList.add('sidenav-expand-collapse')
  span.classList.add('open')
  const sidenavContainer = document.getElementsByClassName("sidenav-container")[0];
  span.addEventListener('click', () => {
    const isOpen = span.classList.contains('open')
    const sidenavResizer = document.getElementsByClassName("sidenav-resize-bar")[0];
    if(!isOpen) {
      sidenavContainer.classList.remove('collapse-width')
      sidenavResizer.classList.remove('force-hide')
    } else {
      sidenavContainer.classList.add('collapse-width')
      sidenavResizer.classList.add('force-hide')
    }
    span.classList.toggle("open");
  })
  divWrapper.append(titleSpan)
  divWrapper.append(span)
  sidenavContainer.prepend(divWrapper)
}

function generateId(prefix, suffix) {
  if(prefix) {
      return `${prefix}-${suffix}`
  }
  return `${suffix}`
}


window.addEventListener('aem-app-ready', () => {
  scrollSidenavSelectionToView()
})


function createTree(parent, data, prefix, level) {
  const ul = document.createElement("ul");
  ul.classList.add("tree");
  parent.appendChild(ul);
  data.forEach((item, idx) => {
    const li = document.createElement("li");
    const newPrefix = generateId(prefix, level)
    const _id = generateId(newPrefix, idx);
    li.setAttribute("id", `sidenav-li-${_id}`);
    ul.appendChild(li);
    const anchor = document.createElement("a");
    const span = document.createElement("span");
    span.classList.add("chevron-icon-span");
    anchor.textContent = item.displayName;
    anchor.setAttribute("data-li-id", _id);
    anchor.setAttribute("title", item.displayName);
    anchor.setAttribute("aria-label", item.displayName);
    const siteURL =
      window.location.protocol +
      "//" +
      window.location.hostname +
      (window.location.port ? ":" + window.location.port : "");
    if (item.url) {
      let navURL = new URL(item.url, siteURL).href;
      anchor.setAttribute("href", navURL);
      anchor.addEventListener("click", (event) => {
        event.preventDefault();
        onClick(anchor.getAttribute("data-li-id"), navURL);
      });
    }
    li.classList.add("sidenav-list-item");
    li.classList.add("closed");
    if (item.children) {
      li.classList.add("has-children");
      const wrapperSpan = document.createElement("span");
      wrapperSpan.classList.add("chevron-text-wrapper");
      wrapperSpan.appendChild(span);
      wrapperSpan.appendChild(anchor);
      li.appendChild(wrapperSpan);
      createTree(li, item.children, newPrefix, idx);
    } else {
      li.appendChild(anchor);
    }
  });
}

function onClick(id, navURL) {
  const url = new URL(navURL);
  url.searchParams.set("expand", id); // set the query parameter
  window.location.href = url.toString(); // navigate
}

// Get the treeview element and create the tree
const treeview = document.getElementsByClassName("sidenav")[0];
addExpandCollapseButton();
createTree(treeview, treeData, '', '');
migrateTree(isDesktop);
addResizeBar(treeview);
isDesktop.addEventListener("change", () => migrateTree(isDesktop));
expandSelection(treeview);

// Add click event listener to each span element
treeview.querySelectorAll("span").forEach((span) => {
  span.addEventListener("click", (event) => {
    // Toggle the "closed" class on the parent li element
    event.currentTarget.parentNode.classList.toggle("closed");
  });
});