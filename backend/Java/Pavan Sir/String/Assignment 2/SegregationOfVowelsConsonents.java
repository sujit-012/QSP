class SegregationOfVowelsConsonents 
{
	public static void main(String[] args) 
	{
		String str = "HelloJava";
		System.out.println(seg(str));
	}
	
	public static String seg(String str)
	{
		char [] ch = str.toCharArray();
		int i = 0;
		int j = ch.length - 1;
		
		while(i < j)
		{
			char ch1 = ch[i];
			char ch2 = ch[j];
			
			if(isVowels(ch1))
			{
				i++;
			}
			else if(!isVowels(ch2))
			{
				j--;
			}
			else
			{
				ch[i] = ch2;
				ch[j] = ch1;
				i++;
				j--;
			}
		}
		
		return new String(ch);
	}
	
	
	public static boolean isVowels(char ch)
	{
		return (ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U' ||
			   ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') ;
	}
}
