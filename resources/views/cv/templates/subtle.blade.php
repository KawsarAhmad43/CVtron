<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>{{ $cv->title }}</title>
    <style>
        body { font-family: sans-serif; color: #333; line-height: 1.5; font-size: 14px; }
        .header { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
        .header h1 { margin: 0; font-size: 24px; text-transform: uppercase; }
        .header p { margin: 5px 0 0; font-size: 12px; }
        .section { margin-bottom: 20px; }
        .section-title { font-size: 16px; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #ccc; margin-bottom: 10px; padding-bottom: 2px; }
        .item { margin-bottom: 10px; }
        .item-header { display: flex; justify-content: space-between; font-weight: bold; }
        .item-sub { font-style: italic; font-size: 12px; margin-bottom: 2px; }
        .item-dates { float: right; font-size: 12px; }
        ul { margin-top: 5px; padding-left: 20px; }
        li { margin-bottom: 2px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>{{ $user->name }}</h1>
        <p>
            {{ $user->email }} | {{ $user->phone }} | {{ $user->address }}
            @if($user->personalInfos->first() && $user->personalInfos->first()->social_links)
                @foreach($user->personalInfos->first()->social_links as $link) | {{ $link }} @endforeach
            @endif
        </p>
    </div>

    @foreach($cv->sections as $section)
        @if($section->contents->count() > 0)
            <div class="section">
                <div class="section-title">{{ $section->title }}</div>
                
                @foreach($section->contents as $content)
                    @php $item = $content->contentable; @endphp
                    
                    @if($section->section_type == 'experience')
                        <div class="item">
                            <div class="item-header">
                                {{ $item->role }}
                                <span class="item-dates">{{ $item->start_date }} - {{ $item->is_current ? 'Present' : $item->end_date }}</span>
                            </div>
                            <div class="item-sub">{{ $item->company }} | {{ $item->location }}</div>
                            <p>{{ $item->description }}</p>
                            @if($item->contributions)
                                <ul>@foreach($item->contributions as $point) <li>{{ $point }}</li> @endforeach</ul>
                            @endif
                        </div>
                    
                    @elseif($section->section_type == 'education')
                         <div class="item">
                            <div class="item-header">
                                {{ $item->institution }}
                                <span class="item-dates">{{ $item->start_date }} - {{ $item->end_date }}</span>
                            </div>
                            <div class="item-sub">{{ $item->degree }} in {{ $item->field_of_study }}</div>
                            @if($item->result) <div>Result: {{ $item->result }}</div> @endif
                        </div>

                    @elseif($section->section_type == 'projects')
                        <div class="item">
                            <div class="item-header">
                                {{ $item->name }}
                                <span class="item-dates">
                                    @if($item->link) <a href="{{ $item->link }}">Link</a> @endif
                                </span>
                            </div>
                            <p>{{ $item->description }}</p>
                            @if($item->tech_stack)
                                <div style="font-size: 12px; color: #666;">Stack: {{ implode(', ', $item->tech_stack) }}</div>
                            @endif
                        </div>
                    
                    @endif
                @endforeach
            </div>
        @endif
    @endforeach
</body>
</html>
