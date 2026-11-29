$(document).ready(function(){
	//限制图片
	$(".news_content img").load(function(i,n){
		var w = $(this).width();
		if(w > 930) {
			h = 930/w* $(this).height();
			$(this).attr({width:930,height:h});
		}
		//alert(w);
	});
	$(".news_content img").each(function(i,n){
		var w = $(this).width();
		if(w > 930) {
			h = 930/w* $(this).height();
			$(this).attr({width:930,height:h});
		}
		//alert(w);
	});
	
	// 关于汉德森 >> 公司历程
	var idxx = 0;
	var ww = $(".history_list01 li").outerWidth(true);
	var lenl = $(".history_list01 li").length;
	var page=lenl-13;
	var wd=ww*page;
	$(".history_list01").animate({ left : '-='+wd}, 'slow');
	$(".p_left").click(function(){
		if($(".history_list01").is(":animated")) return;
		var obj = $(".history_list01 a.on").parent();
		idxx = obj.attr('id');
	
		idxx -- ;
		if(idxx == 0){
			idxx = 0;
			return;
		}
		if(idxx-1 == 0){
			$(".p_left").fadeTo('slow',0.3);
		}
		var pleft = parseInt($(".history_list01").css('left'));
		//alert(pleft);
		if(pleft<0){
			//移动
			$(".history_list01").animate({ left : '+='+ww}, "slow");
		}
		$(".p_right").fadeTo('slow',1);
		$(".history_list01 li a").removeClass("on");
		$(".history_list01 li a").eq(idxx-1).addClass("on");
		$(".history_tr").hide();
		$(".history_tr_"+idxx).show();
	})
	$(".p_right").click(function(){//alert(idx);
		
		if($(".history_list01").is(":animated")) return;
		var obj = $(".history_list01 a.on").parent();
		idxx = obj.attr('id');
		
		idxx ++ ;
		if(idxx >lenl){
			idxx--;
			return;
		}
		if(idxx+1 == lenl){
			$(".p_right").fadeTo('slow',0.3);
		}
		var pleft = parseInt($(".history_list01").css('left'));
		if(isNaN(pleft)){
			pleft=0;
		}
		
		var plen = parseInt(ww*lenl);
		
		if(pleft+plen>862){
			//移动
			$(".history_list01").animate({ left : '-='+ww}, 'slow');
		}
		
		$(".p_left").fadeTo('slow',1);
		$(".history_list01 li a").removeClass("on");
		$(".history_list01 li a").eq(idxx-1).addClass("on");
		$(".history_tr").hide();
		$(".history_tr_"+idxx).show();
	});
	
	//新闻中心 >> 视频资讯- 看视频
	$(".news_pic02 a").click(function(){
		var url=$(this).attr('value');
		flv_show(url);
	})
	$(".view_btn a").click(function(){
		var url=$(this).attr('value');
		flv_show(url);
	})
	$(".news_list03 a").click(function(){
		var url=$(this).attr('value');
		flv_show(url);
	})
	
	//新闻中心 >> 视频资讯- 切换
	var id = 0;
	var w = $(".news_list03_ul li").outerWidth(true);
	var len = $(".news_list03_ul li").length;
	var page=len-6;
	
	$(".news_left").click(function(){
		if($(".news_list03_ul").is(":animated")) return;
		var obj = $(".news_list03_ul a.on").parent();
		id = $(".news_list03_ul a").index(obj);
		id -- ;
		if(id == -1){
			id = 0;
			return;
		}
		if(id-1 == 0){
			$(".news_left").fadeTo('slow',0.3);
		}
		var pleft = parseInt($(".news_list03_ul").css('left'));
		//alert(pleft);
		if(pleft<0){
			//移动
			$(".news_list03_ul").animate({ left : '+='+w}, "slow");
		}
		$(".news_right").fadeTo('slow',1);	
	})
	$(".news_right").click(function(){//alert(idx);
		if($(".news_list03_ul").is(":animated")) return;
		var obj = $(".news_list03_ul img.on").parent();
		id = $(".news_list03_ul a").index(obj);
		id ++ ;
		if(id >len){
			id--;
			return;
		}
		if(id+1 == len){
			$(".news_right").fadeTo('slow',0.3);
		}
		var pleft = parseInt($(".news_list03_ul").css('left'));
		if(isNaN(pleft)){
			pleft=0;
		}
		var plen = parseInt(w*len);
		if(pleft+plen>877){
			//移动
			$(".news_list03_ul").animate({ left : '-='+w}, 'slow');
		}
		$(".news_left").fadeTo('slow',1);
		
	});
	
	//人力资源 >> 招聘信息
	$(".recruitment_kuang").css("display","none");
	$(".recruitment_kuang").eq(0).css("display","block");
	$(".title_color").click(function(){
		var div=$(this).parent().parent().find("div.recruitment_kuang");
		var display=div.css("display");
		if(display=='none'){
			div.css("display","block");
		}else{
			div.css("display","none");
		}
	})
	
	//关于汉德森 >> 宣传视频
	$(".video_list a").click(function(){
		var title=$(this).find('img').attr("title");
		var video=$(this).find('img').attr("name");
		var vid=$(this).find('img').attr("vid");
		$(".video_left h5").html(title);
		$(".a_id").attr("href","down_v5445.html?id="+vid);
		about_flv(video);
		$(".video_list a").removeClass("on");
		$(this).addClass("on");
	})
	var idd = 0;
	var w = $(".video_list li").outerHeight(true);
	var len = $(".video_list li").length;
	var page=len-3;
	$(".d_left").click(function(){
		if($(".video_list").is(":animated")) return;
		var obj = $(".video_list a.on").parent();
		idd = $(".video_list li").index(obj);
		idd -- ;
		if(idd == -1){
			idd = 0;
			return;
		}
		if(idd-1 == 0){
			$(".d_left").fadeTo('slow',0.3);
		}
		var pleft = parseInt($(".video_list").css('top'));
		//alert(pleft);
		if(pleft<0){
			//移动
			$(".video_list").animate({ top : '+='+w}, "slow");
		}
		$(".d_right").fadeTo('slow',1);	
			$(".video_list a").removeClass("on");
		$(".video_list a").eq(idd).addClass("on");
		var title=$(".video_list a.on").find('img').attr("title");
		var video=$(".video_list a.on").find('img').attr("name");
		var vid=$(".video_list a.on").find('img').attr("vid");
		$(".a_id").attr("href","down_v5445.html?id="+vid);
		$(".video_left h5").html(title);
		about_flv(video);
	})
	$(".d_right").click(function(){//alert(idx);
		if($(".video_list").is(":animated")) return;
		var obj = $(".video_list a.on").parent();
		idd = $(".video_list li").index(obj);
		idd ++ ;
		if(idd >=len){
			idd--;
			return;
		}
		
		if(idd+1 == len){
			$(".d_right").fadeTo('slow',0.3);
		}
		var pleft = parseInt($(".video_list").css('top'));
		if(isNaN(pleft)){
			pleft=0;
		}
		var plen = parseInt(w*len);
			
		if(pleft+plen>502){
			//移动
			$(".video_list").animate({ top : '-='+w}, 'slow');
		}
		$(".d_left").fadeTo('slow',1);
		$(".video_list a").removeClass("on");
		$(".video_list a").eq(idd).addClass("on");
		var title=$(".video_list a.on").find('img').attr("title");
		var video=$(".video_list a.on").find('img').attr("name");
		var vid=$(".video_list a.on").find('img').attr("vid");
		$(".a_id").attr("href","down_v5445.html?id="+vid);
		$(".video_left h5").html(title);
		about_flv(video);
	});
	
	//留言提交
	$("#liuy_frm").submit(function(){
		var data = getFormData("#liuy_frm");
		data['cmd'] = 'liuyan';
		var offset = $("#submit").offset();
		
		$.ajax({
			type:'POST',
			data:data,
			dataType:'json',
			url:'ajax.php',
			error:function (XMLHttpRequest, textStatus, errorThrown) {alert(errorThrown);
			   $("#walt").html("保存留言失败，稍后再试").css({left:offset.left+80,top:offset.top}).show(function(){walt_fadeOut();});
			},
			success:function(msg){
				if(msg == null) 
					msg.err = msg+"保存留言失败，稍后再试";
				else{
					if(msg.error== 1) {
						msg.error = "您的留言已经成功保存，我们将与您联系！";
						document.liuy_frm.reset();
					}
				}
				$("#walt").html(msg.error).css({left:offset.left+80,top:offset.top}).show(function(){walt_fadeOut();});
			}
		})
		return false;
	})
	
})
function about_flv(video){
	var src="../wplay4cef.html?source="+video;
	if(video!=''){
			var  mast = '<object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0" width="527" height="411" id="flv" align="middle">';
			mast += '<param name="allowScriptAccess" value="always" />';
			mast += '<param name="allowFullScreen" value="true" />';
			mast += '<param name="wmode" value="transparent" />';
			mast += '<param name="name" value="flv" />';
			mast += '<param name="id" value="flv" />';
			mast += '<param name="movie" value="'+src+'" /><param name="quality" value="high" /><param name="bgcolor" value="#ffffff" />';
			mast += '<embed wmode="transparent" id="flv" src="'+src+'" quality="high" bgcolor="#ffffff" width="527" height="411" name="fiv" align="middle" allowScriptAccess="always" allowFullScreen="true" type="application/x-shockwave-flash" pluginspage="http://www.macromedia.com/go/getflashplayer" />';
			mast += '</object>';
			$(".video_bg").html(mast);
		}else{
			alert("视频不存在");
		}
}
function flv_show(url){
	var top=document.documentElement.scrollTop+100;
	var src="../wplay29b0.html?autoPlay=true&source="+url;
	if(url!=''){
			WMast();
			var mast = '<div id="flash_show" style="position:absolute;left:50%;top:'+top+'px;margin-left:-375px;z-index:9999;display:block;width:730px;height:470px;">';
			mast += '<object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0" width="730" height="470" id="flv" align="middle">';
			mast += '<param name="allowScriptAccess" value="always" />';
			mast += '<param name="allowFullScreen" value="true" />';
			mast += '<param name="wmode" value="transparent" />';
			mast += '<param name="name" value="flv" />';
			mast += '<param name="id" value="flv" />';
			mast += '<param name="movie" value="'+src+'" /><param name="quality" value="high" /><param name="bgcolor" value="#ffffff" />';
			mast += '<embed wmode="transparent" id="flv" src="'+src+'" quality="high" bgcolor="#ffffff" width="730" height="470" name="fiv" align="middle" allowScriptAccess="always" allowFullScreen="true" type="application/x-shockwave-flash" pluginspage="http://www.macromedia.com/go/getflashplayer" />';
			mast += '</object></div><div id="a_show" style="position:absolute;left:50%;top:'+(top+10)+'px;margin-left:320px;z-index:10000;display:block;"><a href="javascript:close_div();" style="color:#fff;"><img src="images/close.png"/></a></div>';
			$("body").append(mast);
			$(".flash_show").css("z-index","9999");
			$(".flash_show").css("left","0px");
			$(".flash_show").css("top","0px");
			$(".flash_show").css("border","4px red solid");
		}else{
			alert("视频不存在");
		}
		
		
}
function close_div(){
	$("#flash_show").remove();
	$("#a_show").remove();
	$("#wmast").remove();
}
function WMast()
{
	if($("#wmast").length == 0)
	{
		var w = $(document).width();
		var h = $(document).height()- ($.browser.msie?4:0);
		var mast = $('<div id="wmast" style="position:absolute;left:0px;top:0px;width:100%;height:100px;text-align:center;background:#000;filter: Alpha(Opacity=70); -moz-opacity:0.7; opacity:0.7;z-index:999;"></div>').appendTo("body");
		$("#wmast").css({height:h});	
	}
}